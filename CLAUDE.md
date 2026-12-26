# TutorFlow Project Brain

TutorFlow helps private tutors organize students, lessons, assignments, and progress.

## Rules
1. Read the related brain files before changing requirements.
2. `docs/PRODUCT.md` is the source of truth for the problem, users, and glossary.
3. Follow the rules and acceptance criteria in the active spec.
4. Do not add out-of-scope features without a new decision (ADR).
5. Use only fictional student data.
6. Record important choices in ADR files, with reasons and rejected options.
7. Never invent test results. Mark tests that were not run as Pending.
8. Ask the project owner when something is unclear or two files conflict.

## Where to find things
| File | What it holds |
|---|---|
| `README.md` | Public introduction and how to run |
| `docs/PRODUCT.md` | Problem, users, North Star, glossary |
| `docs/decisions/ADR-001-fixed-statuses.md` | Why progress values are fixed |
| `docs/decisions/ADR-002-individual-and-group.md` | Why individual and group assignments |
| `docs/decisions/ADR-003-browser-only-prototype.md` | Why the prototype runs only in the browser |
| `specs/001-assignment-management.md` | Rules, messages, acceptance criteria, out of scope |
| `tests/tests-001.md` | Tests linked to acceptance criteria |
| `app/index.html` | The prototype (open in a browser) |
| `app/rules.js` | The rules in code |
| `tests/run-tests.js` | Automated tests |
| `docs/ARCHITECTURE.md` | Parts, data flow, how to add a feature |
| `STATUS.md` | Current progress |
| `.claude/skills/assignment-follow-up/SKILL.md` | Assignment follow-up steps |
| `EVIDENCE.md` | Test and review results |
| `.claude/settings.json` | Turns on the hook that protects specs |
| `.claude/hooks/protect-specs.js` | Blocks the edit tools in `specs/` |

## Current status
@STATUS.md
