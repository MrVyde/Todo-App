// import Task from './task';

// const ProjectManager = (() => {
//   let projects = [];

//   function createProject(name, isDefault = false) {
//     const newProject = {
//       id: Date.now().toString(),
//       name,
//       tasks: [],
//       isDefault
//     };
//     projects.push(newProject);
//     return newProject;
//   }

//   function getProjects() {
//     return projects;
//   }

//   function getProjectById(id) {
//     return projects.find(project => project.id === id);
//   }

//   function addTaskToProject(projectId, title) {
//     const project = getProjectById(projectId);
//     if (project) {
//       const newTask = new Task(title);
//       project.tasks.push(newTask);
//       return newTask;
//     }
//     return null;
//   }

//   function deleteProject(id) {
//     projects = projects.filter(project => project.id !== id);
//   }

//   // Initialize with a default project
//   createProject('Inbox', true);

//   return {
//     createProject,
//     getProjects,
//     getProjectById,
//     addTaskToProject,
//     deleteProject
//   };
// })();

// export default ProjectManager;

//////
import Task from './task';
import StorageManager from './StorageManager';
import Project from './project.js';

let projects = [];

function createProject(name, isDefault = false) {
  const newProject = new Project(name, isDefault);
  projects.push(newProject);
  StorageManager.save(projects);
  return newProject;
}

function getProjects() {
  return projects;
}

function getProjectById(id) {
  return projects.find(project => project.id === id);
}

function addTaskToProject(projectId, title) {
  const project = getProjectById(projectId);
  if (project) {
    const newTask = new Task(title);
    project.tasks.push(newTask);
    StorageManager.save(projects);
    return newTask;
  }
  return null;
}

function deleteProject(id) {
  projects = projects.filter(project => project.id !== id);
  StorageManager.save(projects);
}

function toggleTaskCompletion(projectId, taskId) {
  const project = getProjectById(projectId);
  if (project) {
    const task = project.tasks.find(t => t.id === taskId);
    if (task) {
      task.completed = !task.completed;
      StorageManager.save(projects);
      return task;
    }
  }
  return null;
}


// Load saved data on startup
const saved = StorageManager.load();
if (saved) {
  projects = saved;
} else {
  createProject('Inbox', true);
}

export default {
  createProject,
  getProjects,
  getProjectById,
  addTaskToProject,
  deleteProject,
  toggleTaskCompletion,
};

