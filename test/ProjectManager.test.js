import ProjectManager from '../src/ProjectManager.js';

test('creates a new project', () => {
  const project = ProjectManager.createProject('Test Project');
  expect(project.name).toBe('Test Project');
  expect(ProjectManager.getProjects()).toContainEqual(project);
});

test('creates a new project with correct name', () => {
  const project = ProjectManager.createProject('Test Project');
  expect(project.name).toBe('Test Project');
  expect(project.tasks).toEqual([]);
});


