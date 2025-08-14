import Task from './task';

const TaskManager = (() => {
  let tasks = [];

  function addTask(title) {
    const newTask = new Task(title);
    tasks.push(newTask);
    return newTask;
  }

  function deleteTask(index) {
    tasks.splice(index, 1);
  }

  function getTasks() {
    return tasks;
  }

  function toggleTask(index) {
    if (tasks[index]) {
      tasks[index].toggle();
    }
  }

  return {
    addTask,
    deleteTask,
    getTasks,
    toggleTask
  };
})();

export default TaskManager;