# TutorFlow Architecture

## Current prototype
See [ADR-003](decisions/ADR-003-browser-only-prototype.md). It differs from the planned design below.
- `app/index.html` and `app/style.css`: the screens.
- `app/app.js`: reads input, shows results, saves data in the browser.
- `app/rules.js`: demo data and the spec rules.
- `tests/run-tests.js`: automated tests of `app/rules.js`.

## Planned architecture style
A small web application with a browser-based interface, an application/API layer, and a relational database.

## Main parts
1. **Tutor interface:** manages students, groups, lessons, assignments, and progress views.
2. **Student interface:** displays the student's own assignments and allows progress updates.
3. **Application/API layer:** validates requests, checks user roles and ownership, applies assignment rules, and returns results.
4. **Database:** stores users, tutor-student relationships, groups, group membership, lessons, assignments, and per-student assignment progress.

## Main data concepts
- **User:** account identity and role (`Tutor` or `Student`).
- **TutorStudent:** relationship showing which tutor manages which student.
- **Group:** a group managed by a tutor.
- **GroupMember:** membership of a student in a group.
- **Lesson:** tutor, participants, date, and time.
- **Assignment:** title, due date, creator, and target (student or group).
- **AssignmentProgress:** assignment, student, status, and last-updated time.

## Where the rules apply
The application/API layer enforces every rule in [Spec 001](../specs/001-assignment-management.md): permissions (R1, R6, R7, R11), input checks (R2, R3, R4, R12), and status (R8, R9, R10, R13). The database keeps one progress record per student (R5).

## Typical flow
1. Tutor signs in and selects a student or group.
2. Tutor creates an assignment and enters its title and due date.
3. The application validates the tutor's permission and required fields.
4. The application saves the assignment and creates the relevant progress record(s).
5. Student signs in and views their own assignments.
6. Student updates their own progress.
7. Tutor opens the progress view and reviews statuses.

## How to add a feature
1. Check that it is not listed as out of scope. If it is, record a new decision (ADR) first.
2. Write a new spec in `specs/` with rules, messages, and acceptance criteria.
3. Add at least one test in `tests/` for every acceptance criterion.
4. Change the interface, the API layer, and the database as needed.
5. Update this file, `STATUS.md`, and the table in `CLAUDE.md`.

## Security and privacy
Use fictional data in development and demonstrations. Apply role and ownership checks on the server/API, not only in the interface.

## Implementation note
The parts, data concepts and security notes above describe the planned design. Only the current prototype has been built.
