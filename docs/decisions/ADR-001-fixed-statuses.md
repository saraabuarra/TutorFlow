# ADR-001: Use a Fixed Set of Assignment Statuses

- **Status:** Accepted
- **Date:** 2026-12-22 (updated 2026-12-23)
- **Decided by:** Sara Abu Arra

## Context
Tutors and students need a consistent way to understand assignment progress. Free-text statuses could mean different things to different users and make progress summaries unreliable.

## Decision
Use a fixed list of progress values that the student picks from. The system, not the user, decides when work is Overdue. Every assignment must have a due date, so that the system can make this decision. The exact values and rules are R3, R8, R9, R10 and R13 in [Spec 001](../../specs/001-assignment-management.md).

## Why
- The choices are easy to understand.
- Tutors can review progress consistently.
- The rules can be tested with clear expected results.

## Rejected options
- **Free-text status:** rejected because users could enter inconsistent values.
- **Only two statuses (Done / Not Done):** rejected because it does not show work that has started but is unfinished.
- **Manually setting Overdue:** rejected because the system can determine overdue state from the due date and completion state.
- **Completed cannot be changed back:** rejected because a student may mark work as done by mistake.
- **Optional due date:** rejected because work without a date can never be marked late.

## Consequences
- Tutors must choose a date for every assignment.
- Overdue is calculated, so it is not saved as a progress value.
- A student can correct a wrong Completed mark (R13).
