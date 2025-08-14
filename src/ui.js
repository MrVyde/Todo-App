import ProjectManager from './ProjectManager';

let currentProjectId = ProjectManager.getProjects()[0].id;

function renderProjects() {
  const projectList = document.getElementById('project-list');
  projectList.innerHTML = '';

  ProjectManager.getProjects().forEach(project => {
    const li = document.createElement('li');
    li.textContent = project.name;
    li.dataset.id = project.id;
    if (project.id === currentProjectId) li.style.fontWeight = 'bold';
    li.addEventListener('click', () => {
      currentProjectId = project.id;
      renderProjects();
      renderTasks();
    });
    projectList.appendChild(li);
  });
}

function renderTasks() {
  const taskList = document.getElementById('task-list');
  taskList.innerHTML = '';

  const project = ProjectManager.getProjectById(currentProjectId);
  project.tasks.forEach(task => {
    const li = document.createElement('li');
    li.textContent = task.title;
    taskList.appendChild(li);
  });
}

function setupEventListeners() {
  document.getElementById('add-project-btn').addEventListener('click', () => {
    const name = document.getElementById('new-project-name').value.trim();
    if (name) {
      const newProject = ProjectManager.createProject(name);
      currentProjectId = newProject.id;
      renderProjects();
      renderTasks();
      document.getElementById('new-project-name').value = '';
    }
  });

  document.getElementById('add-task-btn').addEventListener('click', () => {
    const title = document.getElementById('new-task-title').value.trim();
    if (title) {
      ProjectManager.addTaskToProject(currentProjectId, title);
      renderTasks();
      document.getElementById('new-task-title').value = '';
    }
  });
}

function initUI() {
  renderProjects();
  renderTasks();
  setupEventListeners();
}

export default initUI;
