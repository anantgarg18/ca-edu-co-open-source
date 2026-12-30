# API

All functions are synchronous, deterministic and do not write input data or perform I/O. Supply synthetic or anonymized inputs in examples.

- `freeWindows(available, blocked=[])`: merge and subtract half-open intervals of integer minutes after midnight (0–1440); returns disjoint windows.
- `planStudy({days,tasks,maxSession=50,breakMinutes=10})`: each day has an ISO civil date, available windows, optional blocked windows and minute budget (0–1440). Tasks have unique string id, positive integer minutes, optional inclusive deadline and priority 0–100. Returns sessions and unallocated task minutes. Earliest deadlines first; then descending priority; then input order. Up to 366 days and 1000 tasks. Break gaps span windows. Budgets exclude breaks. Greedy, not globally optimal.
- `nextReview({date,stage=0,recalled,intervals=[1,3,7,14,30,60]})`: returns due, stage and intervalDays. Missed recall resets stage. Stage saturates at final index; configurable nondecreasing positive integer intervals.
- `assessmentSummary([{earned,possible}])`: attempted assessments only; weighted percentage, not the mean of individual percentages. Empty result percentage is null.
- `chapterProgress(chapters,assessments=[])`: chapters contain boolean done; assessments contain kind and, for Mock, finite percentage score 0–100. Returns total, done, score (first mock in caller's order, not necessarily newest), coverage (rounded percent or null). Adapted from V3 metrics.
- `reviewCard({step=0,recalled,date})`: V3-compatible progression 0–6 with interval capped at 60 days. Returns reviewed, recalled, step and due only; does not copy arbitrary input fields. Adapted from V3 grade computation.

Use ISO YYYY-MM-DD dates. Split overnight windows into two days. No time-zone conversion, database, automatic academic evaluation or validated learning-outcome guarantee. The library is not a full chatbot. Calling applications handle consent, data storage and access controls.
