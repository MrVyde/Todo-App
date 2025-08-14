import Task from './task.js';

class Project {
  constructor(name, isDefault = false) {
    this.id = Date.now().toString();
    this.name = name;
    this.tasks = [];
    this.isDefault = isDefault;
  }

  addTask(title) {
    const task = new Task(title);
    this.tasks.push(task);
    return task;
  }
}

export default Project;