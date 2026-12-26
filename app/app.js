// TutorFlow interface. All rules are in rules.js.
(function () {
  'use strict';
  const T = window.TutorFlow;
  const KEY = 'tutorflow-demo';
  const $ = (id) => document.getElementById(id);

  let db = load();
  let editing = null;

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || T.seed(); } catch (e) { return T.seed(); }
  }
  function store() {
    try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* keep data in memory */ }
  }

  function el(tag, text, cls) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  }
  function say(text, good) {
    $('message').textContent = text || '';
    $('message').className = text ? (good ? 'good' : 'bad') : '';
  }
  function report(result, success) {
    say(result.ok ? success : result.message, result.ok);
    if (result.ok) store();
  }

  function table(headings, lines, empty) {
    if (!lines.length) return el('p', empty, 'note');
    const t = el('table');
    const head = t.insertRow();
    headings.forEach((h) => head.appendChild(el('th', h)));
    lines.forEach((cells) => {
      const row = t.insertRow();
      cells.forEach((c) => {
        const cell = row.insertCell();
        if (c instanceof Node) cell.appendChild(c); else cell.textContent = c;
      });
    });
    return t;
  }
  const badge = (status) => el('span', status, 'badge ' + status.replace(' ', '').toLowerCase());
  function button(text, onClick, cls) {
    const b = el('button', text, cls);
    b.type = 'button';
    b.addEventListener('click', onClick);
    return b;
  }
  function options(select, list) {
    const old = select.value;
    select.replaceChildren(...list.map(([value, text]) => new Option(text, value)));
    if (list.some(([value]) => value === old)) select.value = old;
  }

  function stopEditing() {
    editing = null;
    $('form').reset();
  }

  function render() {
    const me = db.users.find((u) => u.id === $('actor').value);
    const tutor = me.role === 'Tutor';
    $('tutor').hidden = !tutor;
    $('learner').hidden = tutor;
    if (tutor) renderTutor(me); else renderStudent(me);
    renderChecks(me);
  }

  function renderTutor(me) {
    const mine = db.users.filter((u) => u.tutorId === me.id);
    options($('target'), mine.map((s) => ['student:' + s.id, s.name])
      .concat(db.groups.filter((g) => g.tutorId === me.id).map((g) => ['group:' + g.id, 'Group ' + g.name])));
    options($('student'), mine.map((s) => [s.id, s.name]));

    $('formTitle').textContent = editing ? 'Edit assignment' : 'New assignment';
    $('save').textContent = editing ? 'Save changes' : 'Create assignment';
    $('cancel').hidden = !editing;
    $('target').disabled = !!editing;

    const lines = db.assignments.filter((a) => a.tutorId === me.id).map((a) => {
      const list = a.targetType === 'group' ? db.groups : db.users;
      const actions = el('span');
      actions.append(
        button('Edit', () => {
          editing = a.id;
          say('');
          render();
          $('title').value = a.title;
          $('due').value = a.due;
          $('target').value = a.targetType + ':' + a.targetId;
        }, 'light'),
        button('Delete', () => {
          report(T.deleteAssignment(db, me.id, a.id), 'Assignment deleted.');
          stopEditing();
          render();
        }, 'light'));
      return [a.title, list.find((x) => x.id === a.targetId).name, a.due, actions];
    });
    $('assignments').replaceChildren(table(['Title', 'For', 'Due', ''], lines, 'No assignments yet.'));

    const view = T.progressView(db, me.id, $('student').value, $('today').value);
    $('progress').replaceChildren(view.ok
      ? table(['Title', 'Due', 'Status'], view.rows.map((r) => [r.title, r.due, badge(r.status)]), 'No work for this student.')
      : el('p', view.message, 'note'));
  }

  function renderStudent(me) {
    const view = T.studentList(db, me.id, $('today').value);
    const lines = view.rows.map((r) => {
      const select = el('select');
      select.setAttribute('aria-label', 'Progress for ' + r.title);
      ['Not Started', 'In Progress', 'Completed'].forEach((s) => select.add(new Option(s, s)));
      select.value = r.stored;
      select.addEventListener('change', () => {
        report(T.updateStatus(db, me.id, r.assignmentId, me.id, select.value), 'Progress saved.');
        render();
      });
      return [r.title, r.due, badge(r.status), select];
    });
    $('work').replaceChildren(table(['Title', 'Due', 'Status', 'My progress'], lines, 'No assignments yet.'));
  }

  function renderChecks(me) {
    const attempt = (text, action) => button(text, () => report(action(), 'Allowed.'), 'light');
    const list = [];
    if (me.role === 'Tutor') {
      const other = db.users.find((u) => u.role === 'Student' && u.tutorId !== me.id);
      list.push(
        attempt('View ' + other.name + " (not my student)", () => T.progressView(db, me.id, other.id, $('today').value)),
        attempt('Assign to group "Math Z" (does not exist)', () => T.createAssignment(db, me.id,
          { title: 'Essay draft', due: $('today').value, targetType: 'group', targetId: 'math-z' })));
    } else {
      list.push(attempt('Create an assignment', () => T.createAssignment(db, me.id,
        { title: 'Essay draft', due: $('today').value, targetType: 'student', targetId: me.id })));
      const other = db.progress.find((p) => p.studentId !== me.id);
      if (other) {
        list.push(attempt("Change another student's progress",
          () => T.updateStatus(db, me.id, other.assignmentId, other.studentId, 'Completed')));
      }
    }
    $('checks').replaceChildren(...list);
  }

  $('form').addEventListener('submit', (event) => {
    event.preventDefault();
    const [targetType, targetId] = $('target').value.split(':');
    const input = { title: $('title').value, due: $('due').value, targetType, targetId };
    const result = editing
      ? T.editAssignment(db, $('actor').value, editing, input)
      : T.createAssignment(db, $('actor').value, input);
    report(result, editing ? 'Changes saved.' : 'Assignment created.');
    if (result.ok) stopEditing();
    render();
  });
  $('cancel').addEventListener('click', () => { stopEditing(); say(''); render(); });
  $('actor').addEventListener('change', () => { stopEditing(); say(''); render(); });
  $('today').addEventListener('change', () => {
    if (!$('today').value) $('today').value = now();
    render();
  });
  $('student').addEventListener('change', render);
  $('reset').addEventListener('click', () => {
    db = T.seed();
    store();
    stopEditing();
    say('Demo data reset.', true);
    render();
  });

  function now() {
    const d = new Date();
    return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }

  options($('actor'), db.users.map((u) => [u.id, u.name + ' (' + u.role + ')']));
  $('today').value = now();
  render();
})();
