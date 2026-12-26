// TutorFlow business rules. Rule IDs and messages come from specs/001-assignment-management.md.
(function (root) {
  'use strict';

  const MESSAGES = {
    M1: 'Please enter a title.',
    M2: 'Please choose a due date.',
    M3: 'The title can be at most 100 characters.',
    M4: 'Please choose an existing student or group.',
    M5: 'You are not allowed to do this.'
  };

  // Fictional demo data only.
  function seed() {
    return {
      users: [
        { id: 'sami', name: 'Sami', role: 'Tutor' },
        { id: 'rana', name: 'Rana', role: 'Tutor' },
        { id: 'lina', name: 'Lina', role: 'Student', tutorId: 'sami' },
        { id: 'omar', name: 'Omar', role: 'Student', tutorId: 'sami' },
        { id: 'noor', name: 'Noor', role: 'Student', tutorId: 'sami' },
        { id: 'yara', name: 'Yara', role: 'Student', tutorId: 'rana' }
      ],
      groups: [{ id: 'math-a', name: 'Math A', tutorId: 'sami', members: ['lina', 'omar', 'noor'] }],
      assignments: [],
      progress: [],
      nextId: 1
    };
  }

  const ok = (extra) => Object.assign({ ok: true }, extra);
  const fail = (code) => ({ ok: false, code, message: MESSAGES[code] });

  const user = (db, id) => db.users.find((u) => u.id === id);
  const isTutor = (db, id) => !!user(db, id) && user(db, id).role === 'Tutor';
  const teaches = (db, tutorId, studentId) =>
    isTutor(db, tutorId) && !!user(db, studentId) && user(db, studentId).tutorId === tutorId;

  function isDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return false;
    const d = new Date(value + 'T00:00:00Z');
    return !isNaN(d) && d.toISOString().slice(0, 10) === value;
  }

  // R2, R12, R3
  function checkInput(title, due) {
    const clean = (title || '').trim();
    if (!clean) return fail('M1');
    if ([...clean].length > 100) return fail('M3');
    if (!isDate(due)) return fail('M2');
    return ok({ title: clean });
  }

  // R1, R4, R5
  function createAssignment(db, actorId, input) {
    if (!isTutor(db, actorId)) return fail('M5');
    let members;
    if (input.targetType === 'group') {
      const group = db.groups.find((g) => g.id === input.targetId);
      if (!group) return fail('M4');
      if (group.tutorId !== actorId) return fail('M5');
      members = group.members;
    } else {
      const student = user(db, input.targetId);
      if (!student || student.role !== 'Student') return fail('M4');
      members = [student.id];
    }
    if (!members.every((s) => teaches(db, actorId, s))) return fail('M5');
    const checked = checkInput(input.title, input.due);
    if (!checked.ok) return checked;

    const assignment = {
      id: db.nextId++, title: checked.title, due: input.due, tutorId: actorId,
      targetType: input.targetType, targetId: input.targetId
    };
    db.assignments.push(assignment);
    members.forEach((studentId) =>
      db.progress.push({ assignmentId: assignment.id, studentId, status: 'Not Started' }));
    return ok({ assignment });
  }

  function ownedBy(db, actorId, assignmentId) {
    const a = db.assignments.find((x) => x.id === assignmentId);
    if (!a || !isTutor(db, actorId) || a.tutorId !== actorId) return null;
    return a;
  }

  // R1, R2, R3, R12
  function editAssignment(db, actorId, assignmentId, input) {
    const a = ownedBy(db, actorId, assignmentId);
    if (!a) return fail('M5');
    const checked = checkInput(input.title, input.due);
    if (!checked.ok) return checked;
    a.title = checked.title;
    a.due = input.due;
    return ok({ assignment: a });
  }

  // R1
  function deleteAssignment(db, actorId, assignmentId) {
    if (!ownedBy(db, actorId, assignmentId)) return fail('M5');
    db.assignments = db.assignments.filter((a) => a.id !== assignmentId);
    db.progress = db.progress.filter((p) => p.assignmentId !== assignmentId);
    return ok();
  }

  // R9, R10
  function displayStatus(stored, due, today) {
    if (stored === 'Completed') return 'Completed';
    return today > due ? 'Overdue' : stored;
  }

  // R7, R8, R13
  function updateStatus(db, actorId, assignmentId, studentId, status) {
    const record = db.progress.find((p) => p.assignmentId === assignmentId && p.studentId === studentId);
    if (actorId !== studentId || !record) return fail('M5');
    if (!['Not Started', 'In Progress', 'Completed'].includes(status)) return { ok: false };
    record.status = status;
    return ok();
  }

  function rows(db, studentId, today) {
    return db.progress.filter((p) => p.studentId === studentId).map((p) => {
      const a = db.assignments.find((x) => x.id === p.assignmentId);
      return {
        assignmentId: a.id, title: a.title, due: a.due, stored: p.status,
        status: displayStatus(p.status, a.due, today)
      };
    });
  }

  // R6
  function studentList(db, actorId, today) {
    const u = user(db, actorId);
    if (!u || u.role !== 'Student') return fail('M5');
    return ok({ rows: rows(db, actorId, today) });
  }

  // R11
  function progressView(db, actorId, studentId, today) {
    if (!teaches(db, actorId, studentId)) return fail('M5');
    return ok({ rows: rows(db, studentId, today) });
  }

  const api = {
    MESSAGES, seed, createAssignment, editAssignment, deleteAssignment,
    updateStatus, studentList, progressView, displayStatus
  };
  if (typeof module !== 'undefined') module.exports = api;
  else root.TutorFlow = api;
})(this);
