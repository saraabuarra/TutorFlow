# Spec 001: Assignment Management and Follow-up

Decisions: [ADR-001](../docs/decisions/ADR-001-fixed-statuses.md), [ADR-002](../docs/decisions/ADR-002-individual-and-group.md). North Star: see [PRODUCT.md](../docs/PRODUCT.md#north-star).

## Goal
Allow tutors to create assignments for an individual student or a group, and allow students to view and update their own progress.

## User stories
- As a tutor, I want to create an assignment with a title and due date so students know what work is expected.
- As a tutor, I want to assign work to one student or a group so I can organize individual and shared work.
- As a student, I want to see assignments assigned to me so I know what I need to complete.
- As a student, I want to update my assignment status so my tutor can follow my progress.
- As a tutor, I want to review a student's assignments so I can identify unfinished and overdue work.

## Business rules
- **R1:** Only a tutor can create, edit, or delete an assignment, and only for students they teach.
- **R2:** Every assignment must have a non-empty title.
- **R3:** Every assignment must have a due date.
- **R4:** An assignment target must be either one existing student or one existing group.
- **R5:** A group assignment creates a separate progress record for every member of that group.
- **R6:** A student can view only assignments assigned to that student.
- **R7:** A student can update only their own assignment progress.
- **R8:** Valid progress values are `Not Started`, `In Progress`, and `Completed`; `Overdue` is determined by the system.
- **R9:** An incomplete assignment becomes `Overdue` when the current date is later than its due date.
- **R10:** A completed assignment remains `Completed`, even if its due date has passed.
- **R11:** A tutor can view assignment progress only for students they teach.
- **R12:** A title can have at most 100 characters.
- **R13:** A student can change a `Completed` assignment back to `In Progress`. R9 then applies again.

## Exact messages
| ID | When | Message |
|---|---|---|
| M1 | Title is empty (R2) | `Please enter a title.` |
| M2 | Due date is missing (R3) | `Please choose a due date.` |
| M3 | Title is too long (R12) | `The title can be at most 100 characters.` |
| M4 | Student or group does not exist (R4) | `Please choose an existing student or group.` |
| M5 | User has no permission (R1, R7, R11) | `You are not allowed to do this.` |

## Acceptance criteria

### AC1 — Create a valid assignment
Given an authenticated tutor and an existing student, when the tutor submits an assignment with a title and due date, then the system creates the assignment for that student.

### AC2 — Reject a missing title
Given an authenticated tutor, when the tutor submits an assignment with an empty or whitespace-only title, then the system rejects it and shows M1.

### AC3 — Reject a missing due date
Given an authenticated tutor, when the tutor submits an assignment without a due date, then the system rejects it and shows M2.

### AC4 — Create group progress records
Given an existing group with multiple members, when the tutor assigns work to that group, then each group member receives an independent progress record for the assignment.

### AC5 — Student sees own work only
Given a student account, when the student opens the assignment list, then the system displays only assignments assigned to that student.

### AC6 — Student updates own progress
Given a student and an assignment assigned to that student, when the student changes its progress to `In Progress` or `Completed`, then the system saves the new progress.

### AC7 — Prevent unauthorized progress updates
Given a student account, when the student tries to update another student's assignment progress, then the system rejects the action, shows M5, and leaves the other student's progress unchanged.

### AC8 — Determine overdue status
Given an assignment that is not completed, when the current date is later than its due date, then the system displays its status as `Overdue`.

### AC9 — Preserve completed status
Given an assignment marked `Completed`, when its due date passes, then the system continues to display `Completed`.

### AC10 — Tutor reviews progress
Given a tutor and a student they teach, when the tutor opens that student's progress view, then the system displays that student's assignments and their current statuses.

### AC11 — Reject a title that is too long
Given an authenticated tutor, when the tutor submits a title of 101 characters, then the system rejects it and shows M3.

### AC12 — Student cannot manage assignments
Given a student account, when the student tries to create, edit, or delete an assignment, then the system rejects the action and shows M5.

### AC13 — Reject an unknown target
Given an authenticated tutor, when the tutor submits an assignment for a student or group that does not exist, then the system rejects it and shows M4.

### AC14 — Tutor is limited to own students
Given a tutor, when the tutor tries to create or view assignments for a student they do not teach, then the system rejects the action and shows M5.

### AC15 — Undo Completed
Given a student's own `Completed` assignment, when the student changes it to `In Progress`, then the system saves and displays `In Progress`. If the due date has already passed, it displays `Overdue`.

## Out of scope
- Online payments or invoices.
- Direct chat or messaging.
- Exams, grading, and report cards.
- Video conferencing.
- School-wide administration.
- Attendance tracking.
- Uploading or storing student identity documents.
