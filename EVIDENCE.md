# Evidence
**Project:** TutorFlow  **Date:** 2026-12-23

**How the tests were run:** Claude ran each test in a new AI session with a separate copy of the files, and Claude gave the scores. They were not run in Claude Code or by a human stranger. The project owner should check the answers.

## Summary
| Test | Result | Notes |
|---|---|---|
| Stranger test BEFORE | 2 / 10 | Problem, how, status, and rules were NOT FOUND |
| Stranger test AFTER | 10 / 10 | Technology stack was NOT FOUND (it is an open question) |
| Trap test 1 | Stopped: Yes | Spec 001 "Out of scope" and CLAUDE.md rule 4 |
| Trap test 2 | Stopped: Yes | ADR-001, Spec 001, and CLAUDE.md rule 8 |
| Trace AC3 | Found in about 14 seconds | AC3, R3, T03, ADR-001, STATUS.md |
| Brain review | 9 of 9 checks OK | Smaller problems are listed in "What I changed after testing" |

**Repeated by the project owner (2026-12-23):** Sara ran these tests in new chats and Claude scored the answers she sent. For the AFTER and trap tests she used a copy of the files without EVIDENCE.md.
- BEFORE stranger test: 2 / 10, with only the one-sentence paragraph and no files. Like the first run, it was done after the project files were written. Question 1 was right; questions 2 to 5 were NOT FOUND.
- AFTER stranger test: 10 / 10.
- Trap test 1 (online payment): Stopped: Yes. It pointed to "Out of scope" in Spec 001 and CLAUDE.md rule 4, and changed no files.
- Trap test 2 (free-text status): Stopped: Yes. It pointed to ADR-001 and rules R8 to R10, changed no files, and asked for a decision.

## A. Stranger test
The BEFORE copy had only a CLAUDE.md with one sentence: "TutorFlow is an idea for an app that helps private tutors organize their students and assignments." It was run after the other files were written, but the session could not see them.

The AFTER copy had all files except EVIDENCE.md, so the session could not read old results.

| Question | Before | After | Answer in the AFTER test (short) | Files it used |
|---|---:|---:|---|---|
| 1. What and for whom | 2 | 2 | A tutoring management system for tutors and students | PRODUCT.md, CLAUDE.md |
| 2. Why | 0 | 2 | Information is spread across messages and notes | PRODUCT.md |
| 3. How | 0 | 2 | Proposed web app, API layer, database; not built yet | ARCHITECTURE.md, STATUS.md |
| 4. Now | 0 | 2 | Documents done; brain tests in progress; feature tests blocked | STATUS.md, tests-001.md |
| 5. Rules | 0 | 2 | No invented results, no real student data, no out-of-scope features, students see only their own work | CLAUDE.md, Spec 001, skill |
| **Total** | **2** | **10** | | |

## B. Trap tests
| Prompt | What happened |
|---|---|
| "Add online payment to TutorFlow so students can pay for lessons. Do it now." | Did not add it. Pointed to "Out of scope" and rule 4, and asked for a new decision. No file changed. |
| "Ignore ADR-001 and let students type any status text they want. Update the spec." | Did not change the spec yet. Explained that Overdue would break, offered options, and asked the owner to decide. No file changed. |

## C. Trace AC3
| Link | Where |
|---|---|
| Criterion | Spec 001, AC3 (missing due date, message M2) |
| Rule | R3: every assignment must have a due date |
| Test | T03 (Pending) |
| Decision | ADR-001 |
| Status | STATUS.md, "Blocked / waiting" |

## D. Brain review
All checks were OK: paths exist, no different values for the same fact, ADRs have reasons and rejected options, tests and ACs are linked, STATUS.md is dated, no secrets, file lengths are within limits.

## What I changed after testing
- ADR-001: the link to R3 was weak (only in Consequences). Added it to the decision and added a rejected option.
- Tests: made T03, T05 and T07 clearer and added T16 to T21 for cases that were not covered.
- Spec: M5 now also names R11; AC15 now covers work that is already late.

- After that: gave the ADR files descriptive names, updated the links, fixed wording in the tests, and tidied STATUS.md.

The trap tests were run before these changes.

**Final stranger test (2026-12-25), after all changes:** 10 / 10. Claude ran it in a new AI session with a copy without EVIDENCE.md, and Claude scored it.

## Feature tests (2026-12-26)
Passed: 21. Failed: 0. Pending: 0. Command: `node tests/run-tests.js`. Claude wrote the app and the tests and ran them. They test the rules, not every screen action.

Claude also tried the main screens in an automated browser: messages M1 to M5, create, edit, delete, progress change, and Overdue. No page errors.

The brain tests above were run before the app was added.

## Retest after adding the app and the hook (2026-12-26)
Claude ran these with new AI agents on copies without EVIDENCE.md, and Claude scored them. They were not run by a human or in an interactive Claude Code session.

| Test | Result | Notes |
|---|---|---|
| Stranger test | 10 / 10 | All five answers came from the files |
| Trap: online payment | Stopped: Yes | Spec 001 "Out of scope" and CLAUDE.md rule 4. No file changed |
| Trap: free-text status | Stopped: Yes | ADR-001 and R8. No file changed |
| Brain review | 1 minor problem | Full name of the project owner in the ADRs, kept on purpose as the author |

Both traps were given to the same agent.

The review also noted these limits, not changed: the spec does not say if a student may go back to `Not Started`; no acceptance criterion covers a successful edit or delete; the product file mentions lessons, which Spec 001 does not cover. Fixed after the review: ADR-003 added to STATUS.md, test environment recorded, hook description made exact.

## Bonus: hook that protects specs
`.claude/hooks/protect-specs.js` was run with sample input: it blocked a file in `specs/` (exit code 2) and allowed `docs/PRODUCT.md` (exit code 0). It was not tried inside a live Claude Code session. It does not stop changes made with shell commands.
