---
name: assignment-follow-up
description: Use this skill when creating, reviewing, or following up on TutorFlow assignments. It helps apply the documented assignment rules consistently without inventing product requirements.
---

# Assignment Follow-up Skill

## Before starting
1. Read `docs/PRODUCT.md` to understand TutorFlow users and scope.
2. Read `specs/001-assignment-management.md` for the current assignment rules and acceptance criteria.
3. Read `docs/decisions/ADR-001-fixed-statuses.md` and `docs/decisions/ADR-002-individual-and-group.md` for the accepted design choices.
4. Check `STATUS.md` for current project progress.

## Procedure
1. Find the user's role: tutor or student.
2. Check permission for the action (R1, R6, R7, R11).
3. For a new or edited assignment, check the input (R2, R3, R4, R12).
4. For a group target, apply R5.
5. For a progress change or status view, apply R8, R9, R10 and R13.
6. If something is rejected, show the exact message from the spec.
7. Report what happened. Do not say an action succeeded unless it did.

## Safety and accuracy rules
- Never invent a student, assignment, due date, or test result.
- Use fictional student data in examples.
- If a request conflicts with a rule, explain the conflict and give the rule ID.
- If a requirement is missing or unclear, ask the project owner.
