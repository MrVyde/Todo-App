import Task from './task';

const task1 = new Task('Build a Webpack project');
console.log(task1); // Should log the task object

task1.toggle();
console.log(`Completed: ${task1.completed}`); // Should now be true

// //
import TaskManager from './TaskManager';

TaskManager.addTask('Learn JavaScript');
TaskManager.addTask('Build a Todo App');

console.log(TaskManager.getTasks());

TaskManager.toggleTask(0);
console.log('After toggling first task:', TaskManager.getTasks());

TaskManager.deleteTask(1);
console.log('After deleting second task:', TaskManager.getTasks());

////
import ProjectManager from './ProjectManager';

const inbox = ProjectManager.getProjects()[0];
console.log('Default project:', inbox);

const workProject = ProjectManager.createProject('Work');
ProjectManager.addTaskToProject(workProject.id, 'Finish report');
ProjectManager.addTaskToProject(workProject.id, 'Email client');

console.log('All projects:', ProjectManager.getProjects());

////
import initUI from './ui';

initUI();
