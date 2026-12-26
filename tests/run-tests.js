// Runs T01-T21 from tests-001.md against app/rules.js. Usage: node tests/run-tests.js
const assert = require('node:assert/strict');
const test = require('node:test');
const T = require('../app/rules.js');

const DUE = '2027-01-10';
const BEFORE = '2027-01-09';
const AFTER = '2027-01-11';

const make = (db, title, targetId = 'lina', extra = {}) =>
  T.createAssignment(db, 'sami', { title, due: DUE, targetType: 'student', targetId, ...extra });
function withWork(title = 'Read chapter 2', who = 'lina') {
  const db = T.seed();
  const id = make(db, title, who).assignment.id;
  return { db, id };
}
const set = (db, id, status, actor = 'lina', student = actor) => T.updateStatus(db, actor, id, student, status);
const shown = (db, today, who = 'lina') => T.studentList(db, who, today).rows[0].status;
function rejected(result, code) {
  assert.equal(result.ok, false);
  assert.equal(result.code, code);
  assert.equal(result.message, T.MESSAGES[code]);
}

test('T01 (AC1) create a valid assignment', () => {
  const db = T.seed();
  assert.equal(make(db, 'Read chapter 2').ok, true);
  assert.equal(T.studentList(db, 'lina', BEFORE).rows.length, 1);
});
test('T02 (AC2) nasty: title of spaces only', () => rejected(make(T.seed(), '     '), 'M1'));
test('T03 (AC3) empty due date', () => {
  const db = T.seed();
  rejected(make(db, 'Read chapter 2', 'lina', { due: '' }), 'M2');
  assert.equal(db.assignments.length, 0);
});
test('T04 (AC4) group gets separate records', () => {
  const db = T.seed();
  assert.equal(make(db, 'Practice questions', 'math-a', { targetType: 'group' }).ok, true);
  assert.deepEqual(db.progress.map((p) => p.studentId).sort(), ['lina', 'noor', 'omar']);
  set(db, 1, 'Completed');
  assert.equal(shown(db, BEFORE, 'omar'), 'Not Started');
});
test('T05 (AC5) student sees own work only', () => {
  const { db } = withWork();
  make(db, 'Essay draft', 'omar');
  assert.deepEqual(T.studentList(db, 'lina', BEFORE).rows.map((r) => r.title), ['Read chapter 2']);
});
test('T06 (AC6) Not Started to In Progress', () => {
  const { db, id } = withWork();
  assert.equal(set(db, id, 'In Progress').ok, true);
  assert.equal(shown(db, BEFORE), 'In Progress');
});
test("T07 (AC7) cannot update another student's work", () => {
  const { db, id } = withWork('Essay draft', 'omar');
  rejected(set(db, id, 'Completed', 'lina', 'omar'), 'M5');
  assert.equal(shown(db, BEFORE, 'omar'), 'Not Started');
});
test('T08 (AC8) late work is Overdue', () => {
  const { db, id } = withWork();
  set(db, id, 'In Progress');
  assert.equal(shown(db, AFTER), 'Overdue');
});
test('T09 (AC9) Completed stays Completed', () => {
  const { db, id } = withWork();
  set(db, id, 'Completed');
  assert.equal(shown(db, AFTER), 'Completed');
});
test('T10 (AC10) tutor reviews own student', () => {
  const { db } = withWork();
  const view = T.progressView(db, 'sami', 'lina', BEFORE);
  assert.equal(view.ok, true);
  assert.deepEqual(view.rows.map((r) => [r.title, r.status]), [['Read chapter 2', 'Not Started']]);
});
test('T11 (AC11) nasty: title of 101 letters', () => rejected(make(T.seed(), 'a'.repeat(101)), 'M3'));
test('T12 (AC12) student cannot delete', () => {
  const { db, id } = withWork();
  rejected(T.deleteAssignment(db, 'lina', id), 'M5');
  assert.equal(db.assignments.length, 1);
});
test('T13 (AC13) unknown group', () =>
  rejected(make(T.seed(), 'Essay draft', 'math-z', { targetType: 'group' }), 'M4'));
test("T14 (AC14) cannot view another tutor's student", () =>
  rejected(T.progressView(T.seed(), 'sami', 'yara', BEFORE), 'M5'));
test('T15 (AC15) undo Completed before the due date', () => {
  const { db, id } = withWork();
  set(db, id, 'Completed');
  assert.equal(set(db, id, 'In Progress').ok, true);
  assert.equal(shown(db, BEFORE), 'In Progress');
});
test('T16 (AC1) title of exactly 100 letters', () => assert.equal(make(T.seed(), 'a'.repeat(100)).ok, true));
test('T17 (AC6) In Progress to Completed', () => {
  const { db, id } = withWork();
  set(db, id, 'In Progress');
  assert.equal(set(db, id, 'Completed').ok, true);
  assert.equal(shown(db, BEFORE), 'Completed');
});
test('T18 (AC15) undo Completed after the due date', () => {
  const { db, id } = withWork();
  set(db, id, 'Completed');
  set(db, id, 'In Progress');
  assert.equal(shown(db, AFTER), 'Overdue');
});
test('T19 (AC12) student cannot create or edit', () => {
  const { db, id } = withWork();
  const before = JSON.stringify(db);
  rejected(T.createAssignment(db, 'lina', { title: 'x', due: DUE, targetType: 'student', targetId: 'lina' }), 'M5');
  rejected(T.editAssignment(db, 'lina', id, { title: 'x', due: DUE }), 'M5');
  assert.equal(JSON.stringify(db), before);
});
test('T20 (AC13) unknown student', () => rejected(make(T.seed(), 'Essay draft', 'ziad'), 'M4'));
test('T21 (AC14) cannot assign to another tutor\'s student', () =>
  rejected(make(T.seed(), 'Essay draft', 'yara'), 'M5'));
