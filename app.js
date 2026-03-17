import {
  addTask,
  clearCompleted,
  filterTasks,
  removeTask,
  summarize,
  toggleTask,
} from "./logic.js";

const STORAGE_KEY = "focusflow.tasks.v1";

const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const summary = document.querySelector("#summary");
const clearDoneButton = document.querySelector("#clear-done");
const filterButtons = [...document.querySelectorAll(".filter")];

let tasks = loadTasks();
let currentFilter = "all";

render();

form.addEventListener("submit", (event) => {
  event.preventDefault();
  tasks = addTask(tasks, input.value);
  input.value = "";
  persist();
  render();
});

clearDoneButton.addEventListener("click", () => {
  tasks = clearCompleted(tasks);
  persist();
  render();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    filterButtons.forEach((other) =>
      other.classList.toggle("active", other === button),
    );
    render();
  });
});

taskList.addEventListener("click", (event) => {
  const target = event.target;
  const item = target.closest("li[data-id]");
  if (!item) return;

  const id = item.dataset.id;
  if (target.matches('input[type="checkbox"]')) {
    tasks = toggleTask(tasks, id);
  }

  if (target.matches(".remove")) {
    tasks = removeTask(tasks, id);
  }

  persist();
  render();
});

function render() {
  const visibleTasks = filterTasks(tasks, currentFilter);
  taskList.innerHTML = "";

  for (const task of visibleTasks) {
    const li = document.createElement("li");
    li.className = `task ${task.done ? "done" : ""}`;
    li.dataset.id = task.id;
    li.innerHTML = `
      <div class="left">
        <input type="checkbox" ${task.done ? "checked" : ""} aria-label="Mark task complete" />
        <span class="label"></span>
      </div>
      <button class="remove" type="button" aria-label="Delete task">Delete</button>
    `;
    li.querySelector(".label").textContent = task.title;
    taskList.append(li);
  }

  if (!visibleTasks.length) {
    const empty = document.createElement("li");
    empty.className = "task";
    empty.textContent = "No tasks in this view yet.";
    taskList.append(empty);
  }

  summary.textContent = summarize(tasks);
}

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function loadTasks() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];

  try {
    const parsed = JSON.parse(stored);
    if (Array.isArray(parsed)) {
      return parsed.filter(
        (task) => typeof task.id === "string" && typeof task.title === "string",
      );
    }
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }

  return [];
}
