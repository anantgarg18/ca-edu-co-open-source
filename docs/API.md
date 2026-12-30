# API

All functions are synchronous, deterministic and do not write input data or perform I/O. Supply synthetic or anonymized inputs in examples.

- `freeWindows(available, blocked=[])`: merge and subtract half-open intervals of integer minutes after midnight (0–1440); returns disjoint windows.
- `planStudy({days,tasks,maxSession=50,breakMinutes=10})`: each day has an ISO civil date, available windows, optional blocked windows and minute budget (0–1440). Tasks have unique string id, positive integer minutes, optional inclusive deadline and priority 0–100. Returns sessions and unallocated task minutes. Earliest deadlines first; then descending priority; then input order. Up to 366 days and 1000 tasks. Break gaps span windows. Budgets exclude breaks. Greedy, not globally optimal.
- `nextReview({date,stage=0,recalled,intervals=[1,3,7,14,30,60]})`: returns due, stage and intervalDays. Missed recall resets stage. Stage saturates at final index; configurable nondecreasing positive integer intervals.
- `assessmentSummary([{earned,possible}])`: attempted assessments only; weighted percentage, not the mean of individual percentages. Empty result percentage is null.
- `chapterProgress(chapters,assessments=[])`: chapters contain boolean done; assessments contain kind and, for Mock, finite percentage score 0–100. Returns total, done, score (first mock in caller's order, not necessarily newest), coverage (rounded percent or null). Adapted from V3 metrics.
- `reviewCard({step=0,recalled,date})`: V3-compatible progression 0–6 with interval capped at 60 days. Returns reviewed, recalled, step and due only; does not copy arbitrary input fields. Adapted from V3 grade computation.

Use ISO YYYY-MM-DD dates. Split overnight windows into two days. No time-zone conversion, database, automatic academic evaluation or validated learning-outcome guarantee. The library is not a full chatbot. Calling applications handle consent, data storage and access controls.

## Backlog and numerical tools (0.2.0)

- `remainingViewingMinutes({sourceMinutes,completedSourceMinutes=0,speed=1})`: ceiling of remaining source minutes divided by playback speed (0.25–4). Durations are nonnegative integers.
- `reservedStudyMinutes(rows)`: rows contain date, kind ('planned' or 'actual'), minutes (0–1440), optional bookingId. Counts max(total planned, total actual) per date and booking, plus all unlinked records. No deduplication of unlinked rows.
- `recoverBacklog({startDate,examDate,days=7,dailyBudget,minimumSession=15,backlogs,existing=[]})`: days 1–90; daily budget and dailyLimit in minutes. Each backlog has unique id, sourceMinutes, optional completedSourceMinutes and speed, dailyLimit. Existing rows follow reservedStudyMinutes, plus optional backlogId and done. Future unfinished planned records within the planning horizon credit outstanding work once per linked booking per date; the larger linked reservation consumes capacity. Exam date is excluded. Returns proposed date-level sessions, per-backlog required/credited/allocated/unallocated, and total unallocated. Round-robin start rotates by day. Greedy, not optimal; it neither writes records nor assigns clock times. Caller must deduplicate records and supply accurate linked IDs. If existing reservations exceed capacity or daily limits, the algorithm proposes no extra work against that exceeded constraint; it does not edit existing records.
- `calculatorNames()`: supported identifiers.
- `calculateAcademic(name, inputs)`: structured nonnegative finite numbers up to 1e12, returning name, formula, unit, value, and wholeUnits for break-even. No automatic currency conversion or statutory interpretation. JS floating-point arithmetic, not a financial ledger.

| Calculator | Input order | Assumption |
| --- | --- | --- |
| simple-interest | principal, annual rate %, years | No compounding |
| compound-amount | principal, annual rate %, years | Annual compounding, at most 100 years |
| straight-line-depreciation | cost, residual, useful life | Full-year straight-line estimate |
| break-even-units | fixed cost, contribution per unit | Constant positive contribution; wholeUnits rounds up |
| current-ratio | current assets, current liabilities | Positive liabilities |

Formulas are general educational primitives, not a complete syllabus, professional accounting or tax advice.

## Concept retrieval and note annotation (0.3.0)

- `searchConcepts({query,entries,subject,course,limit=5,aliases={}})`: caller supplies up to 10,000 entries with unique id, term, definition, optional course, subject, source text and up to 20 synonyms. Query up to 1000 characters; up to 200 single-word alias keys with phrase expansions. Unicode NFKC word normalization; exact, phrase and all-meaningful-word ranking, fixed score 300/200/100; ties sorted by id. Exact case-sensitive subject/course filters. Returns status, total and limited results, including the original definition and source label; never invents an answer. Scores are ranking values, not calibrated confidence. Unknown queries return no-match; ambiguity is not silently resolved. No fuzzy spelling correction, embeddings or statutory validation. The caller is responsible for rights, correctness and freshness of the corpus.
- `annotateNotes(text,{literal=false}={})`: up to 60,000 characters. Returns lines with original raw text, absolute UTF-16 start offset, display kind and highlight spans (line-relative UTF-16 start/end, kind, original text), wordCount and highlightCount. Line endings and all content are retained (join raw lines with LF); highlights are heuristic reference and critical-term matches, not verified legal or accounting provisions. Literal mode disables classifications and highlights. No HTML generation or content rewriting. Consumers must render text safely, not inject it as markup.
