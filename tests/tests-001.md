# Test Plan 001: Assignment Management

All test data must be fictional. Run tests using the rules and acceptance criteria in `specs/001-assignment-management.md`.

| Test ID | AC | Input / action | Expected result | Actual result | Status |
|---|---|---|---|---|---|
| T01 | AC1 | Tutor creates an assignment titled `Read chapter 2` for student Lina with due date 2027-01-10. | Assignment is created for that student. | Automated check of the rules passed (2026-12-26) | Pass |
| T02 | AC2 | Tutor submits an assignment with title `"     "` (5 spaces) and due date 2027-01-10. | Request is rejected with message M1. | Automated check of the rules passed (2026-12-26) | Pass |
| T03 | AC3 | Tutor submits an assignment with title `Read chapter 2` for Lina and an empty due date. | Request is rejected with message M2. No assignment is created. | Automated check of the rules passed (2026-12-26) | Pass |
| T04 | AC4 | Tutor assigns `Practice questions` (due 2027-01-10) to group Math A: Lina, Omar, Noor. | Three independent progress records are created. | Automated check of the rules passed (2026-12-26) | Pass |
| T05 | AC5 | Lina has `Read chapter 2`, Omar has `Essay draft`. Lina opens her list. | Lina sees only `Read chapter 2`. | Automated check of the rules passed (2026-12-26) | Pass |
| T06 | AC6 | Lina changes `Read chapter 2` from `Not Started` to `In Progress`. | The status is saved as `In Progress`. | Automated check of the rules passed (2026-12-26) | Pass |
| T07 | AC7 | Lina sends an update setting Omar's `Essay draft` to `Completed`. | Rejected with M5. Omar's progress is unchanged. | Automated check of the rules passed (2026-12-26) | Pass |
| T08 | AC8 | Today is 2027-01-11. `In Progress` work was due 2027-01-10. | The displayed status is `Overdue`. | Automated check of the rules passed (2026-12-26) | Pass |
| T09 | AC9 | Today is 2027-01-11. `Completed` work was due 2027-01-10. | The displayed status remains `Completed`. | Automated check of the rules passed (2026-12-26) | Pass |
| T10 | AC10 | Tutor Sami opens the progress view of his student Lina. | The tutor sees that student's assignments and statuses. | Automated check of the rules passed (2026-12-26) | Pass |
| T11 | AC11 | Tutor submits a title of 101 letters `a` with due date 2027-01-10. | Rejected with M3. | Automated check of the rules passed (2026-12-26) | Pass |
| T12 | AC12 | Lina tries to delete `Read chapter 2`. | Rejected with M5. The assignment still exists. | Automated check of the rules passed (2026-12-26) | Pass |
| T13 | AC13 | Tutor assigns `Essay draft` to group `Math Z`, which does not exist. | Rejected with M4. | Automated check of the rules passed (2026-12-26) | Pass |
| T14 | AC14 | Tutor Sami opens the progress view of Yara, who is not his student. | Rejected with M5. | Automated check of the rules passed (2026-12-26) | Pass |
| T15 | AC15 | Today is 2027-01-09. Lina changes `Completed` work due 2027-01-10 to `In Progress`. | Saved and shown as `In Progress`. | Automated check of the rules passed (2026-12-26) | Pass |
| T16 | AC1 | Tutor submits a title of exactly 100 letters `a` for Lina, due 2027-01-10. | Assignment is created. | Automated check of the rules passed (2026-12-26) | Pass |
| T17 | AC6 | Lina changes `Read chapter 2` from `In Progress` to `Completed`. | The status is saved as `Completed`. | Automated check of the rules passed (2026-12-26) | Pass |
| T18 | AC15 | Today is 2027-01-11. Lina changes `Completed` work due 2027-01-10 to `In Progress`. | Shown as `Overdue` (R13). | Automated check of the rules passed (2026-12-26) | Pass |
| T19 | AC12 | Lina tries to create an assignment, then to edit `Read chapter 2`. | Both rejected with M5. Nothing changes. | Automated check of the rules passed (2026-12-26) | Pass |
| T20 | AC13 | Tutor assigns `Essay draft` to student `Ziad`, who does not exist. | Rejected with M4. | Automated check of the rules passed (2026-12-26) | Pass |
| T21 | AC14 | Tutor Sami creates an assignment for Yara, who is not his student. | Rejected with M5. | Automated check of the rules passed (2026-12-26) | Pass |

## Nasty input tests
- **T02:** A title made only of whitespace must not be accepted.
- **T11:** A title longer than the limit must not be accepted.

## Execution notes
- Run of 2026-12-26: Node 22 on Linux.
- Run `node tests/run-tests.js`. It tests the rules in `app/rules.js`, not clicks on the screen.
- Record the date, environment, actual result, and Pass/Fail after running each test.
- Do not mark a test Pass unless the expected behavior was observed.
- A new test stays Pending until it has been run.
