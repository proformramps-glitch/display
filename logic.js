const generateId = () => {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `task-${Math.random().toString(16).slice(2)}`;
};

export const createTask = (title) => ({
  id: generateId(),
  title: title.trim(),
  done: false,
  createdAt: Date.now(),
});

export const addTask = (tasks, title) => {
  const clean = title.trim();
  if (!clean) return tasks;
  return [createTask(clean), ...tasks];
};

export const toggleTask = (tasks, id) =>
  tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task));

export const removeTask = (tasks, id) => tasks.filter((task) => task.id !== id);

export const clearCompleted = (tasks) => tasks.filter((task) => !task.done);

export const filterTasks = (tasks, filter) => {
  if (filter === "open") return tasks.filter((task) => !task.done);
  if (filter === "done") return tasks.filter((task) => task.done);
  return tasks;
};

export const summarize = (tasks) => {
  const done = tasks.filter((task) => task.done).length;
  const open = tasks.length - done;
  return `${open} open · ${done} done`;
};
