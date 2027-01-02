import test from 'node:test';
import assert from 'node:assert';
import {
  allCategories,
  checkTask,
  createTask,
  filterByCategory,
  filterByStatus,
  isOverdue,
  isValidDate,
  removeTask,
  searchTasks,
  sortTasks,
  today,
  toggleTask,
  updateTask,
} from '../src/tasks.js';

const tasks = [
  { id: '1', title: 'Buy milk', description: '', category: 'Personal', completed: false },
  { id: '2', title: 'Report', description: 'For the lab', category: 'School', completed: true },
];
const ids = (list) => list.map((t) => t.id);

test('a new task is trimmed and not completed', () => {
  const task = createTask({ title: ' Read ', description: ' Chapter 2 ', category: 'School', priority: 'High', dueDate: '' });
  assert.equal(task.title, 'Read');
  assert.equal(task.description, 'Chapter 2');
  assert.equal(task.priority, 'High');
  assert.equal(task.completed, false);
});

test('update changes only the chosen task', () => {
  const next = updateTask(tasks, '1', { title: 'Buy bread ', description: '', category: 'Work' });
  assert.equal(next[0].title, 'Buy bread');
  assert.equal(next[0].category, 'Work');
  assert.equal(next[1], tasks[1]);
});

test('toggle and remove', () => {
  assert.equal(toggleTask(tasks, '1')[0].completed, true);
  assert.equal(toggleTask(tasks, '2')[1].completed, false);
  assert.deepEqual(ids(removeTask(tasks, '1')), ['2']);
  assert.equal(tasks.length, 2);
});

test('search looks at title, description and category', () => {
  assert.deepEqual(ids(searchTasks(tasks, 'MILK')), ['1']);
  assert.deepEqual(ids(searchTasks(tasks, 'lab')), ['2']);
  assert.deepEqual(ids(searchTasks(tasks, ' personal ')), ['1']);
  assert.deepEqual(ids(searchTasks(tasks, '')), ['1', '2']);
});

test('filter by status', () => {
  assert.deepEqual(ids(filterByStatus(tasks, 'All')), ['1', '2']);
  assert.deepEqual(ids(filterByStatus(tasks, 'Active')), ['1']);
  assert.deepEqual(ids(filterByStatus(tasks, 'Done')), ['2']);
});

test('filter by category', () => {
  assert.deepEqual(ids(filterByCategory(tasks, allCategories)), ['1', '2']);
  assert.deepEqual(ids(filterByCategory(tasks, 'School')), ['2']);
  assert.deepEqual(ids(filterByCategory(tasks, 'Work')), []);
});

test('only real dates are accepted', () => {
  assert.equal(isValidDate('2028-02-29'), true);
  for (const text of ['2026-02-29', '2026-13-01', '15.03.2026', '2026-3-5', '']) {
    assert.equal(isValidDate(text), false, text);
  }
});

test('a task needs a title, the due date is optional', () => {
  assert.equal(checkTask({ title: 'Read', dueDate: '' }), null);
  assert.equal(checkTask({ title: ' ', dueDate: '' }), 'Enter a title');
  assert.match(checkTask({ title: 'Read', dueDate: 'tomorrow' }), /YYYY-MM-DD/);
});

test('a task is overdue from the day after its due date', () => {
  const task = { dueDate: '2026-03-15', completed: false };
  assert.equal(isOverdue(task, '2026-03-15'), false);
  assert.equal(isOverdue(task, '2026-03-16'), true);
  assert.equal(isOverdue({ ...task, completed: true }, '2026-03-16'), false);
  assert.equal(isOverdue({ completed: false }, '2026-03-16'), false);
  assert.equal(today(new Date(2026, 2, 5)), '2026-03-05');
});

test('sort by due date puts tasks without a date last', () => {
  const list = [
    { id: 'a', dueDate: '' },
    { id: 'b', dueDate: '2026-05-01' },
    { id: 'c' },
    { id: 'd', dueDate: '2026-04-30' },
  ];
  assert.deepEqual(ids(sortTasks(list, 'Due date')), ['d', 'b', 'a', 'c']);
  assert.deepEqual(ids(sortTasks(list, 'Newest first')), ['a', 'b', 'c', 'd']);
});

test('sort by priority, and by due date within the same priority', () => {
  const list = [
    { id: 'low', priority: 'Low', dueDate: '2026-01-01' },
    { id: 'old task' },
    { id: 'high later', priority: 'High', dueDate: '2026-05-02' },
    { id: 'normal', priority: 'Normal', dueDate: '2026-05-01' },
    { id: 'high sooner', priority: 'High', dueDate: '2026-05-01' },
  ];
  assert.deepEqual(ids(sortTasks(list, 'Priority')), ['high sooner', 'high later', 'normal', 'old task', 'low']);
});

test('completing a repeating task adds the next one', () => {
  const list = [{ id: '1', title: 'Water', dueDate: '2026-03-10', repeat: 'Weekly', completed: false }];
  const [next, done] = toggleTask(list, '1', '2026-03-10');
  assert.deepEqual([next.dueDate, next.repeat, next.completed], ['2026-03-17', 'Weekly', false]);
  assert.notEqual(next.id, '1');
  assert.deepEqual([done.id, done.completed, done.repeat], ['1', true, 'Never']);
  // Unchecking and checking the old one again adds nothing
  const again = toggleTask(toggleTask([next, done], '1', '2026-03-10'), '1', '2026-03-10');
  assert.equal(again.length, 2);
});

test('only a task with a due date can repeat', () => {
  assert.match(checkTask({ title: 'Water', dueDate: '', repeat: 'Daily' }), /due date/);
  assert.equal(checkTask({ title: 'Water', dueDate: '2026-03-10', repeat: 'Daily' }), null);
});
