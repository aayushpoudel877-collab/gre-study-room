# GRE Study Room

GRE Study Room is a browser-based personal tutor for the GRE General Test. It helps a learner start at their actual level, understand what went wrong, and build toward independent exam performance. The stretch targets are **170 Quant, 170 Verbal, and 6.0 Analytical Writing**. Individual readiness will be tracked through fresh practice, retention, timing, and official practice results.

**Project status.** The in-app course includes 41 lessons, including five advanced methods lessons, with 60 vocabulary cards and 13 quick references. The practice system tracks 22 skills and offers 141 foundation and intermediate items plus 28 original advanced problems. The app also includes a resumable diagnostic, scheduled review, five writing prompts, timed drills, and two full-length mock forms. The advanced bank has a separate two-section timed drill and remains distinct from the mock banks. Mock results report raw practice performance. Live AI calls require provider secrets.

## Run in your browser

On the GitHub repository page, choose **Code → Codespaces → Create codespace on main**. The dev container starts the server and forwards port **3000** as private. Open that port in the browser. Core study, grading, and timed tests work without an AI provider key.

For maintainers, the server starts with `node server.mjs` and the automated checks run with `node check.mjs`. Both commands use the Node.js standard library.

To enable hosted coaching, add one or both of `DEEPSEEK_API_KEY` and `OPENAI_API_KEY` as Codespaces secrets scoped to the repository and restart the Codespace. Keep the preview port private. With both keys, ordinary coaching uses DeepSeek V4 Pro and cited web lookups use the OpenAI Responses API on allowed domains. With OpenAI alone, it handles both tasks. The service sends the exercise and learner's question or the submitted essay to the selected provider. Provider usage may incur charges. For a separate private HTTPS host, set a random `GRE_TUTOR_ACCESS_TOKEN` and sign in as `student` with that token. The app saves learning records and drafts in the current browser.

## What the learner should experience

1. **Set a goal.** Choose an exam date, target scores, minutes per day, and explanation language. Allow a learner without a date to start immediately.
2. **Find a starting point.** Take a resumable skill diagnostic across Quant and Verbal, with an optional writing sample. Show which skills need evidence, where the learner struggled, and the next lesson.
3. **Learn one idea.** Explain the concept in plain language, walk through one example, and let the learner try a similar question. Keep GRE practice in English and offer optional Nepali explanations with English exam terminology.
4. **Get help when stuck.** Ask where the reasoning broke down. Give a small hint, then a stronger hint if needed. After submission, explain the correct method and the reasoning behind plausible wrong answers.
5. **Show independent understanding.** Ask an unseen follow-up and revisit the skill in a later session. Give hints and retries less weight than fresh, unassisted answers.
6. **Prepare for exam conditions.** Progress from untimed lessons to mixed timed sets and full mocks. Review accuracy and pacing by skill and compare progress with official POWERPREP results.

For example, if a learner treats a 20% discount followed by a 25% increase as a net 5% increase, the tutor should show that the two percentages have different bases. It can work through a price moving from Rs. 800 to Rs. 640 and back to Rs. 800, then give a new problem with different numbers to test transfer.

## Study inside the app

Open **Learn** and choose a course area, search for a topic, or resume the last unfinished lesson. Every lesson contains concept notes, a worked example, a common mistake, and a self-check with an explanation. Lessons link to the relevant practice skill, Writing, or timed tests. Mark a lesson complete when you finish. Course and vocabulary progress are saved in the current browser.

| Course area | Material included |
| --- | --- |
| Quant | Number sense, fractions, percentages, divisibility, ratios, work rates, exponents, sequences, linear and quadratic algebra, systems, inequalities, coordinate geometry, angles, area, circles, solids, weighted means, statistics, graphs, probability, counting, and question formats. |
| Verbal | Main idea, details, sentence selection, inference, assumptions, tone, sentence structure, single- and multi-blank completion, sentence equivalence, and vocabulary in context. |
| Writing and test strategy | Analyze an Issue instructions, thesis, reasons, counterarguments, examples, an original annotated response, revision, pacing, and a study routine. |
| Quick reference and vocabulary | 13 concise method and formula summaries and 60 vocabulary cards with original example sentences. |

All course text, examples, and self-checks are included in `learning.js` and work without a model account. The Resources screen links to ETS for official materials and benchmarks.

### Target vocabulary from the study PDF

Open **Learn → Vocabulary cards** for the Target Vocabulary deck. The source file named `GRE_Vocab_28_Page_Target.pdf` contains 29 actual PDF pages. The import preserves 1,205 numbered entries and adds 112 separately defined related terms. Repeated headwords are combined into 1,297 cards with their alternate senses and source notes. You can search words and meanings, filter by PDF page, or review matching words as a session. Source numbering has gaps and repeats, so page and entry references are retained as printed.

Each session picks due cards before new cards. Attempt the answer before revealing it. Rate recall **Again** (10 minutes), **Hard** (4 hours), or **Got it** (1 to 120 days as successful reviews accumulate). Reviews prioritize the weaker direction for each word, and the progress counter shows words recalled both ways. The original starter cards remain accessible. Progress is stored in the browser. When a tutor provider is configured, **Ask about this word’s usage** grounds its answer in the target card’s English meanings and page reference.

After revealing an answer, use **Make it stick** to link the word to a mental image or a sentence. The deck includes 24 worked memory cues, and every card can save your own cue in the current browser. **Cover answer and try again** lets you retrieve the answer once more on the same card. Rate your first attempt to keep the next review date tied to your unassisted recall.

The source notes preserve the supplied text, so they can differ from edited study meanings. Targeted corrections cover some obvious spelling and meaning errors. Entries were not individually checked against a dictionary, so consult the page reference when a gloss is unclear.

Run `node finetune/build-vocabulary.mjs` to generate the provenance corpus plus chat JSONL for 1,273 training headwords and 24 held-out headwords. All headwords are available for study. The held-out split is by normalized headword, including its repeated source entries. Run the QLoRA notebook with `dataset = 'vocabulary'` or pass `--dataset vocabulary` to the trainer and comparison. This vocabulary dataset is separate from the original general GRE coaching set.

### Advanced practice and research

- **Learn → Advanced methods** teaches multi-constraint arithmetic, conditional counting, quantitative comparison, competing explanations, and close Verbal distractors. Each lesson has an advanced worked example, a self-check, and a route to practice.
- **Practice → Advanced Quant / Advanced Verbal** gives 16 multi-step Quant problems and 12 Verbal questions, including two original passages with multi-answer inference questions.
- **Tests → Start advanced drill** runs 28 minutes of Quant followed by 18 minutes of Verbal and saves the same review data as ordinary drills.
- **Resources → Advanced sources and teaching notes** catalogs selected ETS, Manhattan Prep, GregMAT, and OpenStax resources. These are links for learners. External test questions, books, and explanations are not downloaded into the corpus or used as training examples. The retrieval corpus contains 16 original teaching notes, with provenance available for every note.

### Retrieval-augmented teaching

The server builds a BM25 index of the original teaching notes. A supervised neural topic classifier with two hidden layers (18 and 12 units) reranks lexical matches. It trains reproducibly on startup from 48 labeled practice-query paraphrases plus the 16 original notes. With no lexical evidence, the retriever returns no notes. Each coaching request receives up to three relevant notes. The server returns clickable citations only for note IDs actually supplied to that request and removes unverified note markers.

The hosted language model performs the tutoring. The retrieval model trains locally and adds context at inference time. DeepSeek V4 Pro uses high reasoning effort for coaching. A separate Qwen3 adapter workflow can train the tutor's response behavior and serve it through an OpenAI-compatible endpoint. Search requests use the separately configured web-search provider.

Run `node train-retrieval.mjs` to reproduce the keyword-only and hybrid comparison on 16 fixed, author-written evaluation queries excluded from classifier training. The current fixture retrieves the expected note in the top three for 15 of 16 queries with BM25 and 16 of 16 with the hybrid. This measures retrieval on a small internal set. It does not establish real-world tutoring accuracy, question difficulty calibration, or GRE score improvements.

### Fine-tune the language model

Open [the GPU training notebook](finetune/colab.ipynb) in [Colab](https://colab.research.google.com/) for a browser-only workflow. The notebook builds 32 original GRE tutoring demonstrations and six held-out evaluation cases, then trains a 4-bit QLoRA adapter on [Qwen3-8B](https://huggingface.co/Qwen/Qwen3-8B). The examples cover hint-first teaching, Quant and Verbal reasoning, essay revision, bilingual coaching, follow-up turns, and grounded citations. They contain no copies of publisher test items, private learner records, or the scored mock bank. This is a pilot dataset meant to test tutoring behavior.

For a CUDA training runner, generate and validate the data with `node finetune/build-data.mjs` and `python finetune/qlora.py validate`. Install `finetune/requirements.txt` in a compatible GPU environment. Run `python finetune/qlora.py train --revision MODEL_COMMIT`, then `python finetune/qlora.py compare --revision MODEL_COMMIT` with the same Hugging Face commit. Training masks the system and learner tokens so loss is computed on the authored tutor reply. The adapter, data fingerprint, and blind comparison appear under `finetune/runs/gre-coach/`.

Review the A/B output against the per-case criteria and record the winner for every case in `grades.json` as an object keyed by case ID, with values `"A"`, `"B"`, or `"tie"`. Run `python finetune/qlora.py reveal` to identify which model won. Check mathematical correctness, answer leakage, citation validity, and natural Nepali before deploying, and expand the held-out set before making quality claims. GPU training and comparison require an external GPU run.

Serve the vetted adapter over a trusted HTTPS endpoint or on the same host's loopback. For example, on a vLLM GPU host use `vllm serve Qwen/Qwen3-8B --revision MODEL_COMMIT --enable-lora --lora-modules gre-coach=/path/to/adapter` behind authenticated HTTPS. Set `GRE_ADAPTER_ENDPOINT` to the full `/v1/chat/completions` URL, `GRE_ADAPTER_MODEL` to `gre-coach`, and `GRE_ADAPTER_API_KEY` when the endpoint requires a bearer token. The app then routes coaching and essay feedback through the adapter with the same retrieval context. OpenAI web lookup remains independently configurable.

## Exam and curriculum map

| Measure | Exam format | Curriculum |
| --- | --- | --- |
| Quantitative Reasoning | 12 questions in 21 minutes, then 15 in 26 minutes | Arithmetic, fractions, ratios, percentages, number properties, algebra, inequalities, rates, geometry, statistics, probability, and data interpretation. Cover quantitative comparison, numeric entry, single-select, and multiple-select. |
| Verbal Reasoning | 12 questions in 18 minutes, then 15 in 23 minutes | Vocabulary in context, passage structure, arguments, inference, text completion with one to three blanks, and sentence equivalence. Include longer passages and their associated questions. |
| Analytical Writing | One 30-minute Analyze an Issue task, presented first | Move from outlining to timed essays. Teach position, reasoning, examples, qualifications, organization, and clear writing. Give feedback anchored to the draft and ask the learner to revise a specific passage. |

The full mock should follow the current 1-hour-58-minute exam shape, including section timing and section-level adaptation in Quant and Verbal. Use an on-screen calculator in Quant and allow marking, skipping, and revisiting questions within the active section. Allow automatic submission when time expires. Report raw accuracy, blanks, time, and skill breakdowns. Any GRE scaled-score estimate needs validation against official practice results and a clear uncertainty range. [ETS test structure](https://www.ets.org/gre/test-takers/general-test/prepare/test-structure.html) · [ETS score information](https://www.ets.org/gre/test-takers/general-test/scores/understand-scores.html)

## How the tutor adapts

| Evidence | Response |
| --- | --- |
| No attempts on a skill | Start with a diagnostic item or a foundation lesson. |
| Repeated conceptual errors | Identify the likely prerequisite and explain it with a different example. Ask the learner to explain one step in their own words. |
| Correct with hints, retries, or a low-confidence guess | Give credit for progress and schedule an unseen question to check independent understanding. |
| Correct but consistently slow | Keep the skill in practice and teach a shorter method or a skip-and-return strategy. |
| Consistent correct answers on fresh items | Increase difficulty and introduce mixed practice. |
| Correct now but due for review | Schedule the skill again after a delay and adjust the next review based on the result. |

Track the question version, skill, difficulty, response, correctness, time, hint use, and whether the item was unseen. Add learner-supplied confidence where it helps identify guesses. Derive a skill profile from those events and tell the learner why each activity was recommended. Use the same evidence to build a daily plan that fits the learner’s available time.

The learner controls when to request a hint or see the full explanation. During a timed mock, coaching and answer explanations appear in the review after submission. Objective answers are graded against verified keys. Writing feedback references the learner’s own draft and gives rubric-aligned revision advice.

## Two agents, one study flow

| Component | Responsibility |
| --- | --- |
| Browser study agent | Runs on phone and desktop without model downloads. Owns the diagnostic, practice, timers, verified grading, local progress, and review schedule. The core app remains usable without a model key. |
| Hosted teaching agent | Handles hard explanations, context-aware hints, bilingual coaching, essay feedback, and cited research. It receives the current exercise and the context needed for the learner’s request. Provider keys stay on the server. |
| Reviewed content bank | Publishes versioned lessons, answer keys, explanations, assessment forms, and tagged original questions. It defines what the learner can be assessed on. |

**Model strategy.** The starter has adapters for hosted DeepSeek V4 Pro and GPT-6.2 Astra. DeepSeek documents 1.6 trillion total and 49 billion active parameters for V4 Pro. Keep the provider replaceable and compare large models on the same held-out GRE questions, essay samples, and tutoring conversations. Track factual correctness, hint quality, clarity in English and Nepali, citation quality, latency, cost, and whether the learner gets a fresh follow-up question right. Use those results to choose models for routine and difficult requests. [DeepSeek V4 Pro model card](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro) · [OpenAI model documentation](https://developers.openai.com/api/docs/models)

**Deployment.** Ship a browser-only interface through a private GitHub Codespaces preview during development. Start with browser-local progress. Add export and import before adding optional account-based sync. Keep provider access behind the server and make it clear when a question or essay draft is sent to a hosted provider. Provide a useful fallback lesson when a model call fails or the budget is exhausted.

## Internet research and question quality

- Search broadly for lessons and references by skill. Treat ETS as the primary source for format, scoring, and rubric details. Use ETS-linked Khan Academy resources for foundations and official POWERPREP for benchmarks.
- For each candidate source, record its URL, publisher, topic, access date, reuse rights, and review status. Link to official and restricted materials. Import material only when its terms support the intended reuse.
- Write original lesson text, questions, passages, distractors, and essay prompts. Record item type, skill, prerequisite, difficulty, answer key, worked solution, and misconception tags. Keep mock forms and evaluation items outside the items repeatedly shown in practice.
- Review answer keys independently. Reject ambiguous wording, multiple plausible answers on single-select items, and explanations that contradict the key. Manually check multi-select scoring and accept equivalent numeric forms where allowed.
- Let the hosted agent suggest or explain material with citations. Require review before generated items enter scored practice or a mock. Keep live search grounded in allowed domains and show links for sourced claims.

## Browser interface

- **Today** shows one recommended task, an estimate of the study time, and the next review due.
- **Practice** opens Quant or Verbal by skill and offers separate learn, untimed drill, and timed modes.
- **Writing** provides an outline, timer, draft space, rubric feedback, and revision history.
- **Mock exams** show a section clock, question navigation, mark for review, and post-test analysis.
- **Progress** shows independent accuracy, retention, pacing, frequent mistakes, and official practice results entered by the learner.
- **Resources** links to official and reviewed material. Keep navigation short, keyboard-accessible, and usable on a phone.

## Implementation order and acceptance checks

| Milestone | Work | Done when |
| --- | --- | --- |
| 1. Import the starter | Publish code, setup notes, and automated checks. Verify basic navigation at phone and desktop widths. | A contributor can open a private browser preview, finish the diagnostic, do a lesson, and recover progress after refresh without a model key. |
| 2. Expand curriculum and adaptivity | Add a prerequisite map, reviewed lesson units, question types, mistake feedback, and spaced review. | Every major exam topic has an entry lesson, guided practice, and unseen follow-ups. Hint-assisted answers cannot mark a skill mastered by themselves. |
| 3. Activate hosted teaching and research | Verify adapters using configured secrets and test answer withholding, bilingual explanations, essay feedback, and citation rendering. | A contributor can reproduce which provider answered, see allowed citations, and confirm that a provider failure keeps ordinary practice usable. |
| 4. Ship writing and timed assessments | Add multiple original essay prompts, rubric feedback with revision, timed mixed sets, and full mock forms. | Timers survive navigation and reloads. Question review and section submission work, scoring is reproducible, and mock and lesson items use separate pools. |
| 5. Validate readiness and teaching quality | Pilot with learners, review essay feedback with human raters, compare model outcomes, and benchmark against official practice results. | Reports describe accuracy and uncertainty honestly. The team can show evidence of retention and transfer and has reviewed accessibility, cost, latency, and provider failure recovery. |

## Contributor workflow

Pick one milestone and open a focused issue. Include the GRE skill or learner problem, the proposed behavior, a concrete example, and how someone else can verify it. In a PR, link the issue and show the affected learner flow, checks run, and sources or rights for new content. Prefer a small working improvement that a second contributor can test. Update this README when the project scope or milestone order changes.

### Compare hosted tutors

Run `node benchmark.mjs` to inspect six held-out scenarios and their review criteria. With a configured server running in the same environment, run `node benchmark.mjs --run http://127.0.0.1:3000` for measured responses, timing, and citations. This intentionally makes model requests, which may incur provider charges. Compare two configurations using separate runs and the same six scenarios. Have a reviewer record whether each reply is correct, teaches the next step, and satisfies the case-specific notes. Treat these small results as engineering evidence. A broader independent study is needed to measure learning gains or calibrate GRE readiness.

## Starting references

- [ETS GRE preparation and POWERPREP](https://www.ets.org/gre/test-takers/general-test/prepare.html)
- [ETS Math Review and Khan Academy material](https://www.in.ets.org/preparation-gre.html)
- [ETS Analytical Writing scoring descriptions](https://www.ets.org/gre/test-takers/general-test/prepare/content/analytical-writing/scoring.html)
- [ETS licensing and permissions](https://www.ets.org/legal/permissions/licensing.html)

