# GRE Study Room

Open Today → Personalize my plan to set your preferred starting activity, section, time, language and optional score goals. A short practice set adapts after each answer. Misses, guesses and hinted answers get priority over due reviews and score gaps. Retry an item without help to clear it from your list. The seven-day chart uses local calendar dates. Estimates are for planning only.

Start with a diagnostic, practise a specific question type or take a timed mock exam. The review screen shows where you lost marks. Scheduled reviews bring missed skills back into practice.

The course includes 41 lessons, 60 vocabulary cards, 21 quick references and 25 writing prompts, with three sample essays scored 6, 4 and 2. The practice bank covers 22 skills across 13 question types, with 514 questions from foundation to exam level and 28 advanced problems. Every Quant skill has at least three hard questions, which come up once the medium ones are done.

The seven mock exams use a separate bank of 588 scored questions. The independent mocks show raw counts. The tutor falls back to built-in notes when the configured service is unavailable.

## Course book and 16-week plan

Open **Learn → Course book** for 16 chapters (12 Quant, 3 Verbal, 1 Writing). Each has full explanations, four worked examples and graded exercises, 182 in total. Getting 80% of a chapter's exercises right passes it. `book-check.mjs` solves all 144 Quant exercises a second time.

**Learn → 16-week plan** sets weekly tasks across the book, practice, vocabulary, reading, essays, mocks and the free official ETS material. Chapter tasks tick themselves. The rest are ticked by hand.

The book text is original. `long-reading.js` adds six longer passages from public-domain Project Gutenberg editions, with original questions.

## My library

**Learn → My library** opens your own PDF, image and text files inside the study room with a credit watermark, notes, a missed-question log that returns after 1, 3, 7 and 21 days, and tasks for the 16-week plan. Files stay in the browser's IndexedDB and are never uploaded. Titles, notes and logged questions are saved with the rest of your progress. Do not commit books to this repository.

**Make study cards** on a book's page builds insights, summary cards, flashcards, word cards and an easy-reading view from a PDF or text file. Everything is quoted from the book or the vocabulary deck, without AI. Scanned PDFs need text recognition first. PDF text is read by [pdf.js](https://mozilla.github.io/pdf.js/) 6.5.438 (Apache 2.0) in `vendor/pdfjs`.

## Traps

Open **Traps** to find the mistakes behind your wrong Quant answers. Each wrong choice comes from one of 17 named mistakes, such as taking a percent of the wrong amount or averaging without weights. After you answer, the page shows how each choice was reached, with a Nepali explanation of the mistake. **Practice** repeats that mistake with new numbers. Two correct answers in a row beat a trap, and it comes back after 3, 7 and 21 days.

The 27 question types generate new numbers each time, so they have no fixed answer key. `check.mjs` solves 200 of each type by a separate method. Trap results do not change the skill estimates.

## Visual lessons

Open **Videos** to choose a 42–53 second narrated lesson on percentage changes, weighted averages, area, reading evidence or developing an Issue paragraph. Use captions, click a transcript chapter to replay it, or skip to the activity. The short videos are original illustrated examples with synthetic English narration. Each lesson has an independent checkpoint. Progress, playback position on pause and paragraph drafts use the same private record as the rest of the app. Checkpoints do not affect mock scores.

## Official practice workbook

Open **ETS** for a companion to [ETS Practice Test 3](https://www.ets.org/gre/test-takers/general-test/prepare/test-prep-accessible-formats.html). Read questions at ETS. Enter option positions from top to bottom in the workbook, using one row per blank for multi-column completions. Submitting locks that section for review. This paper has 35 items per measure. For current adaptive timing and scoring use [POWERPREP](https://www.ets.org/gre/test-takers/general-test/prepare/powerprep.html).

- [Verbal](https://www.ets.org/pdfs/gre/gre-practice-test-3-verbal-18-point.pdf) and [Quant](https://www.ets.org/pdfs/gre/gre-practice-test-3-quant-18-point.pdf) page references point to the question, passage or chart.
- [Key](https://www.ets.org/pdfs/gre/gre-practice-test-3-answers-18-point.pdf) response positions and [evaluation tables](https://www.ets.org/pdfs/gre/gre-practice-test-3-evaluating-performance-18-point.pdf) were indexed on December 20, 2026. Tables 1A–1D supply percentage correct for the historical reference group. Table 2 is used only after both sections of that specific measure are submitted.
- The tutor receives a selected record, including the answer position, reference percentage and original hints. No full ETS paper is copied or used for weight training. [Reader commentary](https://www.ets.org/pdfs/gre/gre-practice-test-3-writing-responses-18-point.pdf) informs draft feedback.
- The Reading section adds original exercises about [2010 and 2020 regional census counts](https://www.census.gov/data/tables/time-series/dec/popchange-data-text.html). The tutor receives the source counts for those questions.

## Run it

```
docker compose up --build
```

Then open http://localhost:3000. Without Docker, run `node server.mjs` (Node.js 22 or later, no packages to install). The checks run with `node check.mjs`.

On the GitHub repository page, choose **Code → Codespaces → Create codespace on main**. The dev container starts the server and forwards port **3000** as private. Open that port in the browser. Core study, grading, and timed tests work without an AI provider key.

### Public site

The public site runs on Vercel. `api/index.mjs` passes every request to the same `server.mjs`, and `vercel.json` routes them there. It has no database and no AI key: each visitor's progress stays in their own browser, and the tutor answers from the built-in notes. Never add the Turso variables or `GROQ_API_KEY` to that project, because the server would then hold one shared record. To update it, deploy a clean copy of `main` with `vercel deploy --prod`.

### Personal cloud workspace

Keep port 3000 private. One server holds one learner profile. Everyone with access to the workspace can see the same progress. Use only trusted code and keep repository write access restricted. Restart an existing Codespace after adding secrets.

- Set TURSO_DATABASE_URL and TURSO_AUTH_TOKEN as Codespaces secrets for a dedicated database. Outside Codespaces also set GRE_TUTOR_ACCESS_TOKEN and sign in as student over HTTPS. Never expose the port publicly without authentication.
- Progress, mock answers, drafts and review schedules are saved in Turso. If storage is unconfigured, progress is saved in the browser instead. A previous browser record can be copied once from Progress when the cloud profile is empty. The app never deletes old data.
- Wait for “Saved to Turso” before closing. Work on one device at a time. If another tab has already saved, copy out any drafts before reloading. The server rejects stale revisions and records over 2 MB.
- GROQ_API_KEY enables openai/gpt-oss-120b. Set GRE_AI=off to use only built-in study notes. GRE_AI_MODEL overrides the model. A custom GRE_AI_ENDPOINT uses GRE_AI_API_KEY independently. Check provider quotas before use. When you ask the tutor, your question, exercise and study context or submitted draft are sent to the provider. Keys stay on the server.
- Open Reading for six new original arguments and 42 questions on published prose. Choose a passage or retry previously missed items. The explanations follow your attempt. Use Tests for timed sessions without coaching.

## What the learner should experience

1. **Set a goal.** Choose an exam date, target scores, minutes per day, and explanation language. Allow a learner without a date to start immediately.
2. **Find a starting point.** Take a resumable skill diagnostic across Quant and Verbal, with an optional writing sample. Show which skills need evidence, where the learner struggled, and the next lesson.
3. **Learn one idea.** Explain the concept in plain language, walk through one example, and let the learner try a similar question. Keep GRE practice in English and offer optional Nepali explanations with English exam terminology.
4. **Get help when stuck.** Ask where the reasoning broke down. Give a small hint, then a stronger hint if needed. After submission, explain the correct method and the reasoning behind plausible wrong answers.
5. **Show independent understanding.** Ask an unseen follow-up and revisit the skill in a later session. Give hints and retries less weight than fresh, unassisted answers.
6. **Prepare for exam conditions.** Progress from untimed lessons to mixed timed sets and full mocks. Review accuracy and pacing by skill and compare progress with official POWERPREP results.

For example, if a learner treats a 20% discount followed by a 25% increase as a net 5% increase, the tutor should show that the two percentages have different bases. It can work through a price moving from Rs. 800 to Rs. 640 and back to Rs. 800, then give a new problem with different numbers to test transfer.

## Study inside the app

Open **Learn** and choose a course area, search for a topic, or resume the last unfinished lesson. Every lesson contains concept notes, a worked example, a common mistake, and a self-check with an explanation. Lessons link to the relevant practice skill, Writing, or timed tests. Mark a lesson complete when you finish. Course and vocabulary progress are saved in the connected cloud profile.

| Course area | Material included |
| --- | --- |
| Quant | Number sense, fractions, percentages, divisibility, ratios, work rates, exponents, sequences, linear and quadratic algebra, systems, inequalities, coordinate geometry, angles, area, circles, solids, weighted means, statistics, graphs, probability, counting, and question formats. |
| Verbal | Main idea, details, sentence selection, inference, assumptions, tone, sentence structure, single- and multi-blank completion, sentence equivalence, and vocabulary in context. |
| Writing and test strategy | Analyze an Issue instructions, thesis, reasons, counterarguments, examples, an original annotated response, revision, pacing, and a study routine. |
| Quick reference and vocabulary | 21 concise method and formula summaries and 60 vocabulary cards with original example sentences. |

All course text, examples, and self-checks are included in `learning.js` and work without a model account. The Resources screen links to ETS for official materials and benchmarks.

### Target vocabulary from the study PDF

Open **Learn → Vocabulary cards** for the Target Vocabulary deck. The source file named `GRE_Vocab_28_Page_Target.pdf` contains 29 actual PDF pages. The import preserves 1,205 numbered entries and adds 112 separately defined related terms. Repeated headwords are combined into 1,297 cards with their alternate senses and source notes. You can search words and meanings, filter by PDF page, or review matching words as a session. Source numbering has gaps and repeats, so page and entry references are retained as printed.

Each session picks due cards before new cards. Attempt the answer before revealing it. Rate recall **Again** (10 minutes), **Hard** (4 hours), or **Got it** (1 to 120 days as successful reviews accumulate). Reviews prioritize the weaker direction for each word, and the progress counter shows words recalled both ways. The original starter cards remain accessible. Progress uses the same cloud profile. When a tutor provider is configured, **Ask about this word’s usage** grounds its answer in the target card’s English meanings and page reference.

After revealing an answer, use **Make it stick** to link the word to a mental image or a sentence. The deck includes 24 worked memory cues, and every card can save your own cue in the connected cloud profile. **Cover answer and try again** lets you retrieve the answer once more on the same card. Rate your first attempt to keep the next review date tied to your unassisted recall.

The source notes preserve the supplied text, so they can differ from edited study meanings. Targeted corrections cover some obvious spelling and meaning errors. Entries were not individually checked against a dictionary, so consult the page reference when a gloss is unclear.

Run `node finetune/build-vocabulary.mjs` to generate the provenance corpus plus chat JSONL for 1,273 training headwords and 24 held-out headwords. All headwords are available for study. The held-out split is by normalized headword, including its repeated source entries. Run the QLoRA notebook with `dataset = 'vocabulary'` or pass `--dataset vocabulary` to the trainer and comparison. This vocabulary dataset is separate from the original general GRE coaching set.

### Advanced practice and research

- **Learn → Advanced methods** teaches multi-constraint arithmetic, conditional counting, quantitative comparison, competing explanations, and close Verbal distractors. Each lesson has an advanced worked example, a self-check, and a route to practice.
- **Practice → Advanced Quant / Advanced Verbal** gives 16 multi-step Quant problems and 12 Verbal questions, including two original passages with multi-answer inference questions.
- **Tests → Start advanced drill** runs 28 minutes of Quant followed by 18 minutes of Verbal and saves the same review data as ordinary drills.
- **Resources → Advanced sources and teaching notes** catalogs selected ETS, Manhattan Prep, GregMAT, and OpenStax resources. These are links for learners. External test questions, books, and explanations are not downloaded into the corpus or used as training examples. The retrieval corpus contains 16 original teaching notes, with provenance available for every note.

### Retrieval-augmented teaching

The server builds a BM25 index of the original teaching notes. A supervised neural topic classifier with two hidden layers (18 and 12 units) reranks lexical matches. It trains reproducibly on startup from 48 labeled practice-query paraphrases plus the 38 original notes (16 teaching notes and 22 strategy notes). With no lexical evidence, the retriever returns no notes. Each coaching request receives up to three relevant notes. The server returns clickable citations only for note IDs actually supplied to that request and removes unverified note markers.

The language model at `GRE_AI_ENDPOINT` writes the tutoring reply. The retrieval model trains locally and adds context to each request. The model itself is not retrained by learners' questions. The optional Qwen3 adapter workflow below can train the tutor's response style and serve it through the same setting.

Run `node train-retrieval.mjs` to reproduce the keyword-only and hybrid comparison on 16 fixed, author-written evaluation queries excluded from classifier training. The current fixture retrieves the expected note in the top three for 14 of 16 queries with BM25 and 16 of 16 with the hybrid. This measures retrieval on a small internal set. It does not establish real-world tutoring accuracy, question difficulty calibration, or GRE score improvements.

### Fine-tune the language model

Open [the GPU training notebook](finetune/colab.ipynb) in [Colab](https://colab.research.google.com/) for a browser-only workflow. The notebook builds 32 original GRE tutoring demonstrations and six held-out evaluation cases, then trains a 4-bit QLoRA adapter on [Qwen3-8B](https://huggingface.co/Qwen/Qwen3-8B). The examples cover hint-first teaching, Quant and Verbal reasoning, essay revision, bilingual coaching, follow-up turns, and grounded citations. They contain no copies of publisher test items, private learner records, or the scored mock bank. This is a pilot dataset meant to test tutoring behavior.

For a CUDA training runner, generate and validate the data with `node finetune/build-data.mjs` and `python finetune/qlora.py validate`. Install `finetune/requirements.txt` in a compatible GPU environment. Run `python finetune/qlora.py train --revision MODEL_COMMIT`, then `python finetune/qlora.py compare --revision MODEL_COMMIT` with the same Hugging Face commit. Training masks the system and learner tokens so loss is computed on the authored tutor reply. The adapter, data fingerprint, and blind comparison appear under `finetune/runs/gre-coach/`.

Review the A/B output against the per-case criteria and record the winner for every case in `grades.json` as an object keyed by case ID, with values `"A"`, `"B"`, or `"tie"`. Run `python finetune/qlora.py reveal` to identify which model won. Check mathematical correctness, answer leakage, citation validity, and natural Nepali before deploying, and expand the held-out set before making quality claims. GPU training and comparison require an external GPU run.

Serve the vetted adapter over a trusted HTTPS endpoint or on the same host's loopback. For example, on a vLLM GPU host use `vllm serve Qwen/Qwen3-8B --revision MODEL_COMMIT --enable-lora --lora-modules gre-coach=/path/to/adapter` behind authenticated HTTPS. Set `GRE_AI_ENDPOINT` to the full `/v1/chat/completions` URL, `GRE_AI_MODEL` to `gre-coach`, and `GRE_AI_API_KEY` when the endpoint requires a bearer token. The app then routes coaching and essay feedback through the adapter with the same retrieval context. Nothing in this repository has been trained with this workflow yet; it needs a GPU run.

## Exam and curriculum map

| Measure | Exam format | Curriculum |
| --- | --- | --- |
| Quantitative Reasoning | 12 questions in 21 minutes, then 15 in 26 minutes | Arithmetic, fractions, ratios, percentages, number properties, algebra, inequalities, rates, geometry, statistics, probability, and data interpretation. Cover quantitative comparison, numeric entry, single-select, and multiple-select. |
| Verbal Reasoning | 12 questions in 18 minutes, then 15 in 23 minutes | Vocabulary in context, passage structure, arguments, inference, text completion with one to three blanks, and sentence equivalence. Include longer passages and their associated questions. |
| Analytical Writing | One 30-minute Analyze an Issue task, presented first | Move from outlining to timed essays. Teach position, reasoning, examples, qualifications, organization, and clear writing. Give feedback anchored to the draft and ask the learner to revise a specific passage. |

The seven mock forms follow the format ETS has used since September 22, 2023: about 1 hour 58 minutes, the Issue essay first, then two Verbal and two Quant sections. As on the real test, the order after the essay is random. Each measure's first section always comes before its second. The optional endurance setting adds a hidden, unscored practice section. The second section of each measure depends on the first: 8 or more correct out of 12 gives the harder second section. The test screen has the same tools as the real one: Mark, Review (a list of every question in the section, showing which are answered and marked, where you can jump to any of them), Back, Next, and Hide Time. Within a section you can skip questions and come back to them. Each section submits itself when its clock runs out, and the clock keeps running if you leave the page. Quant sections open with Quantitative Comparison questions, followed by five-option multiple choice, numeric entry, a select-all question and a data table. The Quant calculator works like the one on the test: four operations with order of operations, parentheses, square root, sign change, memory keys, and **Transfer display** to copy the result into a numeric-entry box.

Mocks 3 and 4 add Reading Comprehension in every format ETS lists: single-answer questions with five choices, select-all questions with three choices, and select-in-passage questions, where you click the sentence that fits the description. They also have longer multi-paragraph passages, five-choice single-blank Text Completion, and short arguments that ask what would weaken, strengthen, or be assumed. Each Quant section has Quantitative Comparison, five-choice multiple choice, a select-all question, numeric entry, and two questions on a shared data table. Mocks 1 and 2 were brought up to the same format: their single-blank completions now have five choices, and each of their six verbal sections opens with a longer passage that has a five-choice question, a select-all question and a select-in-passage question. Their other reading questions still have four choices.

Mocks 6 and 7 are original forms in the same format as Mocks 3 and 4. The test suite (`node check.mjs`) recomputes the answers to their 84 Quant questions and to the 184 newer practice Quant questions from the numbers in the question, so a wrong answer key fails the build.

Apart from Mock 5's textbook problems, all questions are written for this project. Copying ETS, Manhattan Prep, Magoosh or other publishers' question banks into the app would break their copyright, so the Resources page links to the free official material instead: POWERPREP's two practice tests, the ETS Math Review, ETS sample questions by type, and the ETS pool of Issue topics (the actual essay prompts come from this list). It also links to Khan Academy and OpenStax for free math review.

Mock 5 is built only from published material that may legally be reused. Its 42 Quant problems are quoted from four OpenStax textbooks (Prealgebra 2e, Elementary Algebra 2e, Introductory Statistics 2e and Contemporary Mathematics), which are licensed CC BY 4.0. The wording of each problem is kept. Where a textbook asks for several things, the mock asks for one, and some problems are recast as Quantitative Comparisons or select-all questions. Its 42 Verbal questions use sentences and passages quoted exactly from public-domain books on Project Gutenberg. In every completion the correct answer is the word the author wrote; in Sentence Equivalence one of the two answers is. The reading questions on those passages are original. Every question links to its source, and the Issue prompt is a sentence from Mill's *On Liberty*. Textbook problems run easier than the GRE, so the hard second Quant section uses the multi-step ones (rates against wind, work, quadratics, weighted mixtures and counting). Even so, expect Mock 5 to feel easier than the official POWERPREP tests.

Results show raw accuracy, blanks, timing, route and skill breakdowns. The coach uses ETS reader commentary for qualitative revision guidance. [ETS test structure](https://www.ets.org/gre/test-takers/general-test/prepare/test-structure.html) · [ETS score information](https://www.ets.org/gre/test-takers/general-test/scores/understand-scores.html)

## Reading real published prose

The Practice bank includes 42 questions on 14 excerpts from public-domain books by Adam Smith, John Stuart Mill, Charles Darwin (two books), Henry David Thoreau, Frederick Douglass, Mary Wollstonecraft, James Madison, Ralph Waldo Emerson, William James, W. E. B. Du Bois, Jane Austen, Michael Faraday and John Muir. Each excerpt is quoted exactly from its Project Gutenberg edition and links to it. The questions and explanations are original. Real GRE passages come from published academic and literary writing, so this gives practice on authentic, older and denser prose than the generated passages. Actual GRE questions are copyrighted by ETS and are not included; POWERPREP on the Resources page is the free official source for them.

### Real-prose Verbal sections and question-type practice

Tests → "Start real-prose Verbal sections" gives two Verbal sections at real length and timing: 12 questions in 18 minutes, then 15 in 23. Each section mixes Text Completion and Sentence Equivalence with whole public-domain passages, using a new random selection each time. There is no ETS "past test" to copy: ETS doesn't release retired tests for reuse, and its questions are copyrighted. This drill is the closest honest substitute: real published prose with GRE-format questions.

Practice → "Practice by GRE question type" lists every format with its count and serves unseen questions first:

- Text Completion with one, two and three blanks
- Sentence Equivalence
- Reading Comprehension: single answer, select all, and select a sentence
- short arguments and vocabulary in context
- Quantitative Comparison
- Multiple Choice with one answer or select all
- Numeric Entry

The bank was weakest in completions, equivalences, comparisons and arguments, so 71 original items were added in those formats, with answer positions rotated.

## Games and breaks

Learn → Games and breaks has three short activities for between study blocks:

- **Word typing game.** Round 1 shows a meaning and you type the word, within 20 seconds; small typos in long words count as close. Round 2 starts after round 1 and uses the same words the other way round: you see the word and type its meaning, within 30 seconds. Meanings are matched on shared key words, and you can overrule a wrong grade when your synonym was right. Every answer updates the vocabulary review schedule, so missed words return sooner.
- **Mental-math sprint.** 60 seconds of percents, fractions, squares, quick equations and averages: the arithmetic Quant expects without the calculator.
- **Focus timer.** 25-minute study blocks and 5-minute breaks. The countdown stays in the header while you move between pages.

The app follows the system's light or dark setting, and the header button switches between them.

## Mock debrief and learning profile

After a mock, the review starts with a tutor debrief. It lists what went wrong, such as blank answers, running out of time, fast wrong answers that point to careless reading, marked questions that were still wrong, missing the harder second section, and a short essay. It then gives a plan built on the skills missed most. The AI tutor can expand the debrief into a 7-day plan; without AI, the debrief and matching notes still appear.

The Progress page also describes how the learner learns, based on their practice history. It covers whether they use hints often and whether hints lead to a correct next answer, whether they rush (most misses under 25 seconds) or get stuck (misses over 2 minutes), whether answers marked "sure" are often wrong, and whether Verbal and Quant accuracy differ. The tutor receives this one-line summary with every request and adjusts how it explains things. For example, it slows a rusher down with a prediction step and gives hint-heavy learners one small step at a time. These are simple rules over the learner's own data, not a trained model.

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

## How adaptivity works, and what the models are

| Piece | What it does | What it is not |
| --- | --- | --- |
| Mock routing | 8 or more correct in a first section sends you to the harder second section of that measure, wherever it falls in the random order. | Not item-level adaptive. ETS doesn't publish its routing rule, so 8/12 is our choice. |
| Skill mastery | Bayesian Knowledge Tracing per skill (start 0.25, learn 0.12, guess 0.2, slip 0.1). Hinted or guessed answers count as practice but not as evidence, so they can't raise mastery on their own. Shown on Progress. | Parameters are set by hand, not fitted to data. |
| Correctness model | A five-feature logistic regression (bias, mastery, difficulty, seen before, Quant or Verbal), trained online by gradient descent on your own unassisted answers in the browser. It starts from hand-set weights and moves as you practise. Today's recommendation takes due reviews first, then the skill with the lowest predicted chance of a correct answer. | A small per-learner model. It doesn't learn from other learners. |
| Spaced review | Each skill's next review moves out 1, 1, 3, 7 and 14 days as you get fresh, unassisted answers right. A miss brings it back at once. Vocabulary cards have their own schedule. | |
| Retrieval (RAG) | BM25 plus a small two-hidden-layer neural network reranker over 38 original notes (teaching notes plus one strategy note per skill) and the vocabulary cards. The top notes go into every tutor request, and the reply may cite only those notes. | The notes are fixed. The tutor doesn't add to them by itself. |
| Fine-tuning | `finetune/` has a QLoRA workflow and data for a Qwen3-8B adapter. | Not run as part of this app. No trained adapter ships with it. |

`node check.mjs` tests the scoring, routing, mastery, the correctness model and the calculator.

## Two agents, one study flow

| Component | Responsibility |
| --- | --- |
| Browser study agent | Runs on phone and desktop without model downloads. Owns the diagnostic, practice, timers, verified grading, local progress, and review schedule. The core app remains usable without a model key. |
| Hosted teaching agent | Handles hard explanations, context-aware hints, bilingual coaching, essay feedback, and cited research. It receives the current exercise and the context needed for the learner’s request. Provider keys stay on the server. |
| Reviewed content bank | Publishes versioned lessons, answer keys, explanations, assessment forms, and tagged original questions. It defines what the learner can be assessed on. |

**Model strategy.** The default configured provider is Groq with GPT-OSS 120B. Keep the provider replaceable and compare models on the same held-out GRE questions, essay samples, and tutoring conversations. Track factual correctness, hint quality, clarity in English and Nepali, citation quality, latency, and whether the learner gets a fresh follow-up question right.

**Deployment.** Ship a browser-only interface through a private GitHub Codespaces preview during development. Use the private Turso profile for persistence. Keep provider access behind the server and make it clear when a question or essay draft is sent to a hosted provider. Provide a useful fallback lesson when a model call fails or the budget is exhausted.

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

Run `node benchmark.mjs` to inspect six held-out scenarios and their review criteria. With a configured server running in the same environment, run `node benchmark.mjs --run http://127.0.0.1:3000` for measured responses, timing, and citations. This makes real requests to the configured free AI service. Compare two configurations using separate runs and the same six scenarios. Have a reviewer record whether each reply is correct, teaches the next step, and satisfies the case-specific notes. Treat these small results as engineering evidence. A broader independent study is needed to measure learning gains or calibrate GRE readiness.

## Starting references

- [ETS GRE preparation and POWERPREP](https://www.ets.org/gre/test-takers/general-test/prepare.html)
- [ETS Math Review and Khan Academy material](https://www.in.ets.org/preparation-gre.html)
- [ETS Analytical Writing scoring descriptions](https://www.ets.org/gre/test-takers/general-test/prepare/content/analytical-writing/scoring.html)
- [ETS licensing and permissions](https://www.ets.org/legal/permissions/licensing.html)

