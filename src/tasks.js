import { nextDueDate } from './repeat.js';

// Everything that changes or filters the task list.
// The functions return a new list and leave the old one unchanged.

export const categories = ['Work', 'School', 'Personal'];
export const defaultCategory = categories[0];

export const priorities = ['High', 'Normal', 'Low'];
export const defaultPriority = 'Normal';

// Dates are kept as text, such as 2026-03-15. An empty text means no due date.
export const isValidDate = (text) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  const date = new Date(`${text}T00:00:00Z`);
  return !isNaN(date) && date.toISOString().startsWith(text); // refuses 2026-02-30
};

// Today on this phone, in the same form as a due date
export const today = (now = new Date()) =>
  [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('-');

export const isOverdue = (task, day = today()) =>
  Boolean(task.dueDate) && !task.completed && task.dueDate < day;

// Returns what is wrong with the values, or null when they can be saved
export const checkTask = ({ title, dueDate, repeat }) => {
  if (!title.trim()) return 'Enter a title';
  if (dueDate && !isValidDate(dueDate)) return 'Enter the due date as YYYY-MM-DD';
  if (repeat && repeat !== 'Never' && !dueDate) return 'Pick a due date for a repeating task';
  return null;
};

export const createTask = ({ title, description, category, priority, dueDate, repeat }) => ({
  id: Date.now().toString(),
  title: title.trim(),
  description: description.trim(),
  category,
  priority,
  dueDate,
  repeat,
  completed: false,
});

export const updateTask = (tasks, id, values) =>
  tasks.map((t) =>
    t.id === id
      ? { ...t, ...values, title: values.title.trim(), description: values.description.trim() }
      : t
  );

// Completing a repeating task adds the next one. The completed one stops repeating,
// so that checking it again does not add another copy.
export const toggleTask = (tasks, id, day = today()) =>
  tasks.flatMap((t) => {
    if (t.id !== id) return [t];
    const toggled = { ...t, completed: !t.completed };
    if (t.completed || !t.dueDate || !t.repeat || t.repeat === 'Never') return [toggled];
    const next = { ...t, id: Date.now().toString(), dueDate: nextDueDate(t.dueDate, t.repeat, day) };
    return [next, { ...toggled, repeat: 'Never' }];
  });

export const removeTask = (tasks, id) => tasks.filter((t) => t.id !== id);

export const statuses = ['All', 'Active', 'Done'];

export const filterByStatus = (tasks, status) =>
  status === 'All' ? tasks : tasks.filter((t) => t.completed === (status === 'Done'));

export const allCategories = 'All categories';

export const filterByCategory = (tasks, category) =>
  category === allCategories
    ? tasks
    : tasks.filter((t) => (t.category || defaultCategory) === category);

export const sortOrders = ['Newest first', 'Due date', 'Priority'];

// The closest date first, tasks without a date at the end
const byDueDate = (a, b) => (a.dueDate || '9999').localeCompare(b.dueDate || '9999');

// Tasks saved before priorities existed count as normal
const priorityRank = (task) => priorities.indexOf(task.priority || defaultPriority);

export const sortTasks = (tasks, order) => {
  if (order === 'Due date') return [...tasks].sort(byDueDate);
  // The closer date comes first when the priority is the same
  if (order === 'Priority') {
    return [...tasks].sort((a, b) => priorityRank(a) - priorityRank(b) || byDueDate(a, b));
  }
  return tasks;
};

export const searchTasks = (tasks, text) => {
  const search = text.trim().toLowerCase();
  return tasks.filter(
    (t) =>
      t.title.toLowerCase().includes(search) ||
      t.description.toLowerCase().includes(search) ||
      (t.category || '').toLowerCase().includes(search)
  );
};
