// Everything that changes or filters the task list.
// The functions return a new list and leave the old one unchanged.

export const categories = ['Work', 'School', 'Personal'];
export const defaultCategory = categories[0];

export const createTask = ({ title, description, category }) => ({
  id: Date.now().toString(),
  title: title.trim(),
  description: description.trim(),
  category,
  completed: false,
});

export const updateTask = (tasks, id, { title, description, category }) =>
  tasks.map((t) =>
    t.id === id
      ? { ...t, title: title.trim(), description: description.trim(), category }
      : t
  );

export const toggleTask = (tasks, id) =>
  tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));

export const removeTask = (tasks, id) => tasks.filter((t) => t.id !== id);

export const statuses = ['All', 'Active', 'Done'];

export const filterByStatus = (tasks, status) =>
  status === 'All' ? tasks : tasks.filter((t) => t.completed === (status === 'Done'));

export const allCategories = 'All categories';

export const filterByCategory = (tasks, category) =>
  category === allCategories
    ? tasks
    : tasks.filter((t) => (t.category || defaultCategory) === category);

export const searchTasks = (tasks, text) => {
  const search = text.trim().toLowerCase();
  return tasks.filter(
    (t) =>
      t.title.toLowerCase().includes(search) ||
      t.description.toLowerCase().includes(search) ||
      (t.category || '').toLowerCase().includes(search)
  );
};
