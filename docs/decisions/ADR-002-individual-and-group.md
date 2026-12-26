# ADR-002: Allow Assignments for One Student or a Group

- **Status:** Accepted
- **Date:** 2026-12-22
- **Decided by:** Sara Abu Arra

## Context
Tutors may teach students individually and in small groups. Some assignments are intended for one learner, while others are shared by everyone in a group.

## Decision
Support both individual and group assignments, with separate progress for each student. The exact rules are R4 and R5 in [Spec 001](../../specs/001-assignment-management.md).

## Why
- It supports both individual and small-group tutoring.
- Tutors do not need to create the same assignment repeatedly.
- Each student can have a different completion status for shared work.

## Rejected options
- **Individual assignments only:** rejected because tutors would have to repeat the same entry for group work.
- **Group assignments with one shared status:** rejected because one student's progress should not overwrite another student's progress.
- **Assignments for an entire institution:** rejected because TutorFlow is designed for private tutors, not school administration.

## Consequences
- The data needs one progress record for each student and assignment.
- The system must know the members of each group.
- What happens when a student joins a group later is still an open question (see STATUS.md).
