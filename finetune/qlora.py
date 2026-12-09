"""Train a Qwen3 tutoring adapter and compare it with the untouched base model."""

import argparse
import hashlib
import json
import os
import random
from contextlib import nullcontext
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DEFAULT_BASE = "Qwen/Qwen3-8B"


def load_rows(name, training):
    path = ROOT / "data" / (name + ".jsonl")
    rows = [json.loads(line) for line in path.read_text(encoding="utf-8").splitlines() if line.strip()]
    roles = ["system", "user", "assistant"] if training else ["system", "user"]
    if not rows or any([msg["role"] for msg in row["messages"]] != roles for row in rows):
        raise ValueError(f"Invalid {name} conversation data")
    return rows


def encode_training_row(tokenizer, row, max_length):
    messages = row["messages"]
    prompt = tokenizer.apply_chat_template(
        messages[:-1], tokenize=True, add_generation_prompt=True, enable_thinking=False
    )
    completion = tokenizer.encode(messages[-1]["content"], add_special_tokens=False) + [tokenizer.eos_token_id]
    if len(prompt) + len(completion) > max_length:
        raise ValueError(f"Conversation {row['id']} exceeds the token budget. Increase --max-length.")
    return {"input_ids": prompt + completion, "labels": [-100] * len(prompt) + completion}


def parse_args():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("command", choices=["validate", "train", "compare", "reveal"])
    parser.add_argument("--dataset", choices=["gre", "vocabulary"], default="gre")
    parser.add_argument("--base", default=DEFAULT_BASE)
    parser.add_argument("--revision", default="main", help="An immutable Hugging Face model commit for reproducible runs")
    parser.add_argument("--output")
    parser.add_argument("--max-length", type=int, default=1536)
    parser.add_argument("--epochs", type=int, default=3)
    return parser.parse_args()


def main():
    args = parse_args()
    output = Path(args.output) if args.output else ROOT / "runs" / ("gre-vocabulary" if args.dataset == "vocabulary" else "gre-coach")
    if args.command == "reveal":
        grades = json.loads((output / "grades.json").read_text(encoding="utf-8"))
        key = json.loads((output / "comparison-key.json").read_text(encoding="utf-8"))
        totals = {"base": 0, "adapter": 0, "tie": 0}
        if set(grades) != set(key) or any(value not in {"A", "B", "tie"} for value in grades.values()):
            raise ValueError("Grade every held-out case with A, B, or tie before revealing the models.")
        for case, winner in grades.items():
            totals["tie" if winner == "tie" else key[case][winner]] += 1
        print(json.dumps(totals, indent=2))
        return
    prefix = "vocabulary-" if args.dataset == "vocabulary" else ""
    train = load_rows(prefix + "train", True)
    heldout = load_rows(prefix + "heldout", False)
    if set(row["id"] for row in train) & set(row["id"] for row in heldout):
        raise ValueError("Training and evaluation overlap")
    if args.dataset == "vocabulary" and set(row["term"] for row in train) & set(row["term"] for row in heldout):
        raise ValueError("Vocabulary training and evaluation share a headword")
    if args.command == "validate":
        print(f"Validated {len(train)} training conversations and {len(heldout)} held-out prompts.")
        return

    import torch
    from peft import LoraConfig, PeftModel, get_peft_model, prepare_model_for_kbit_training
    from transformers import AutoModelForCausalLM, AutoTokenizer, BitsAndBytesConfig, Trainer, TrainingArguments

    if not torch.cuda.is_available():
        raise RuntimeError("Start a CUDA GPU runtime to train or compare adapters.")
    torch.manual_seed(42)
    dtype = torch.bfloat16 if torch.cuda.is_bf16_supported() else torch.float16
    tokenizer = AutoTokenizer.from_pretrained(args.base, revision=args.revision, trust_remote_code=False)
    config = BitsAndBytesConfig(load_in_4bit=True, bnb_4bit_quant_type="nf4",
                                bnb_4bit_use_double_quant=True, bnb_4bit_compute_dtype=dtype)
    model = AutoModelForCausalLM.from_pretrained(
        args.base, revision=args.revision, quantization_config=config, device_map={"": 0}, trust_remote_code=False
    )
    adapter = output / "adapter"

    if args.command == "train":
        examples = [encode_training_row(tokenizer, row, args.max_length) for row in train]
        model = prepare_model_for_kbit_training(model, gradient_checkpointing_kwargs={"use_reentrant": False})
        model.config.use_cache = False
        model = get_peft_model(model, LoraConfig(
            r=16, lora_alpha=32, lora_dropout=0.05, task_type="CAUSAL_LM",
            target_modules=["q_proj", "k_proj", "v_proj", "o_proj"]
        ))
        model.print_trainable_parameters()

        def collate(rows):
            width = max(len(row["input_ids"]) for row in rows)
            padded = [width - len(row["input_ids"]) for row in rows]
            return {
                "input_ids": torch.tensor([row["input_ids"] + [tokenizer.pad_token_id] * n for row, n in zip(rows, padded)]),
                "labels": torch.tensor([row["labels"] + [-100] * n for row, n in zip(rows, padded)]),
                "attention_mask": torch.tensor([[1] * len(row["input_ids"]) + [0] * n for row, n in zip(rows, padded)]),
            }

        trainer = Trainer(model=model, train_dataset=examples, data_collator=collate, args=TrainingArguments(
            output_dir=str(output / "trainer"), num_train_epochs=args.epochs, per_device_train_batch_size=1,
            gradient_accumulation_steps=4, learning_rate=1e-4, logging_steps=2, save_strategy="no",
            bf16=dtype == torch.bfloat16, fp16=dtype == torch.float16, report_to=[], seed=42,
            label_names=["labels"], remove_unused_columns=False,
        ))
        trainer.train()
        model.save_pretrained(adapter)
        tokenizer.save_pretrained(adapter)
        metadata = {
            "base": args.base, "revision": args.revision, "resolved_commit": model.config._commit_hash,
            "epochs": args.epochs, "training_rows": len(train), "dataset": args.dataset,
            "training_data_sha256": hashlib.sha256((ROOT / "data" / (prefix + "train.jsonl")).read_bytes()).hexdigest(),
        }
        (output / "training.json").write_text(json.dumps(metadata, indent=2), encoding="utf-8")
        print(f"Adapter saved to {adapter}")
        return

    metadata = json.loads((output / "training.json").read_text(encoding="utf-8"))
    if metadata.get("dataset", "gre") != args.dataset:
        raise ValueError("Compare with the same dataset used for training.")
    if metadata["base"] != args.base or metadata["resolved_commit"] != model.config._commit_hash:
        raise ValueError("Comparison requires the same immutable base revision recorded in training.json.")
    model = PeftModel.from_pretrained(model, adapter).eval()
    model.generation_config.do_sample = False
    for name in ("temperature", "top_p", "top_k", "min_p"):
        setattr(model.generation_config, name, None)
    randomizer = random.Random(42)
    comparisons, key = [], {}
    for row in heldout:
        prompt = tokenizer.apply_chat_template(
            row["messages"], add_generation_prompt=True, tokenize=True, enable_thinking=False,
            return_dict=True, return_tensors="pt"
        ).to(model.device)
        replies = {}
        for arm in ("base", "adapter"):
            with torch.inference_mode(), model.disable_adapter() if arm == "base" else nullcontext():
                tokens = model.generate(**prompt, max_new_tokens=250, do_sample=False)
            replies[arm] = tokenizer.decode(tokens[0, prompt["input_ids"].shape[1]:], skip_special_tokens=True)
        order = ["base", "adapter"]
        randomizer.shuffle(order)
        key[row["id"]] = dict(zip(("A", "B"), order))
        comparisons.append({
            "id": row["id"], "case": json.loads(row["messages"][1]["content"]),
            "criteria": row["criteria"], "A": replies[order[0]], "B": replies[order[1]],
        })
    (output / "comparison.json").write_text(json.dumps(comparisons, indent=2, ensure_ascii=False), encoding="utf-8")
    (output / "comparison-key.json").write_text(json.dumps(key, indent=2), encoding="utf-8")
    print(f"Blind comparison saved to {output / 'comparison.json'}")


if __name__ == "__main__":
    os.environ.setdefault("TOKENIZERS_PARALLELISM", "false")
    main()
