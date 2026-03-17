import test from "node:test";
import assert from "node:assert/strict";

import {
  addTask,
  clearCompleted,
  filterTasks,
  removeTask,
  summarize,
  toggleTask,
} from "../logic.js";

test("addTask ignores whitespace-only titles", () => {
  const existing = [{ id: "1", title: "Existing", done: false }];
  const result = addTask(existing, "   ");
  assert.equal(result.length, 1);
  assert.equal(result[0].id, "1");
});

test("toggleTask flips task completion status", () => {
  const tasks = [{ id: "1", title: "Task", done: false }];
  const toggled = toggleTask(tasks, "1");
  assert.equal(toggled[0].done, true);
});

test("removeTask removes matching id", () => {
  const tasks = [
    { id: "1", title: "A", done: false },
    { id: "2", title: "B", done: false },
  ];
  const result = removeTask(tasks, "1");
  assert.deepEqual(result.map((t) => t.id), ["2"]);
});

test("clearCompleted keeps only open tasks", () => {
  const tasks = [
    { id: "1", title: "A", done: false },
    { id: "2", title: "B", done: true },
  ];
  const result = clearCompleted(tasks);
  assert.deepEqual(result.map((t) => t.id), ["1"]);
});

test("filterTasks returns done tasks", () => {
  const tasks = [
    { id: "1", title: "A", done: false },
    { id: "2", title: "B", done: true },
  ];
  const result = filterTasks(tasks, "done");
  assert.deepEqual(result.map((t) => t.id), ["2"]);
});

test("summarize returns open/done counts", () => {
  const tasks = [
    { id: "1", title: "A", done: false },
    { id: "2", title: "B", done: true },
    { id: "3", title: "C", done: false },
  ];
  assert.equal(summarize(tasks), "2 open · 1 done");
});
