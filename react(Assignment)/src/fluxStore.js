import { Dispatcher } from "flux";

export const AppDispatcher = new Dispatcher();

let tasks = [];
const listeners = new Set();

export const TaskActions = {
  addTask(text) {
    AppDispatcher.dispatch({ type: "ADD_TASK", text });
  },
  removeTask(id) {
    AppDispatcher.dispatch({ type: "REMOVE_TASK", id });
  }
};

AppDispatcher.register(action => {
  if (action.type === "ADD_TASK") {
    tasks = [...tasks, { id: Date.now(), text: action.text }];
  } else if (action.type === "REMOVE_TASK") {
    tasks = tasks.filter(task => task.id !== action.id);
  } else {
    return;
  }
  listeners.forEach(listener => listener());
});

export const TaskStore = {
  getTasks: () => tasks,
  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }
};
