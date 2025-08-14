/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/ProjectManager.js":
/*!*******************************!*\
  !*** ./src/ProjectManager.js ***!
  \*******************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _task_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./task.js */ \"./src/task.js\");\n/* harmony import */ var _StorageManager_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./StorageManager.js */ \"./src/StorageManager.js\");\n/* harmony import */ var _project_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./project.js */ \"./src/project.js\");\n// import Task from './task';\r\n\r\n// const ProjectManager = (() => {\r\n//   let projects = [];\r\n\r\n//   function createProject(name, isDefault = false) {\r\n//     const newProject = {\r\n//       id: Date.now().toString(),\r\n//       name,\r\n//       tasks: [],\r\n//       isDefault\r\n//     };\r\n//     projects.push(newProject);\r\n//     return newProject;\r\n//   }\r\n\r\n//   function getProjects() {\r\n//     return projects;\r\n//   }\r\n\r\n//   function getProjectById(id) {\r\n//     return projects.find(project => project.id === id);\r\n//   }\r\n\r\n//   function addTaskToProject(projectId, title) {\r\n//     const project = getProjectById(projectId);\r\n//     if (project) {\r\n//       const newTask = new Task(title);\r\n//       project.tasks.push(newTask);\r\n//       return newTask;\r\n//     }\r\n//     return null;\r\n//   }\r\n\r\n//   function deleteProject(id) {\r\n//     projects = projects.filter(project => project.id !== id);\r\n//   }\r\n\r\n//   // Initialize with a default project\r\n//   createProject('Inbox', true);\r\n\r\n//   return {\r\n//     createProject,\r\n//     getProjects,\r\n//     getProjectById,\r\n//     addTaskToProject,\r\n//     deleteProject\r\n//   };\r\n// })();\r\n\r\n// export default ProjectManager;\r\n\r\n//////\r\n\r\n\r\n\r\n\r\nlet projects = [];\r\n\r\nfunction createProject(name, isDefault = false) {\r\n  const newProject = new _project_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"](name, isDefault);\r\n  projects.push(newProject);\r\n  _StorageManager_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"].save(projects);\r\n  return newProject;\r\n}\r\n\r\nfunction getProjects() {\r\n  return projects;\r\n}\r\n\r\nfunction getProjectById(id) {\r\n  return projects.find(project => project.id === id);\r\n}\r\n\r\nfunction addTaskToProject(projectId, title) {\r\n  const project = getProjectById(projectId);\r\n  if (project) {\r\n    const newTask = new _task_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"](title);\r\n    project.tasks.push(newTask);\r\n    _StorageManager_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"].save(projects);\r\n    return newTask;\r\n  }\r\n  return null;\r\n}\r\n\r\nfunction deleteProject(id) {\r\n  projects = projects.filter(project => project.id !== id);\r\n  _StorageManager_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"].save(projects);\r\n}\r\n\r\nfunction toggleTaskCompletion(projectId, taskId) {\r\n  const project = getProjectById(projectId);\r\n  if (project) {\r\n    const task = project.tasks.find(t => t.id === taskId);\r\n    if (task) {\r\n      task.completed = !task.completed;\r\n      _StorageManager_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"].save(projects);\r\n      return task;\r\n    }\r\n  }\r\n  return null;\r\n}\r\n\r\n\r\n// Load saved data on startup\r\nconst saved = _StorageManager_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"].load();\r\nif (saved) {\r\n  projects = saved;\r\n} else {\r\n  createProject('Inbox', true);\r\n}\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({\r\n  createProject,\r\n  getProjects,\r\n  getProjectById,\r\n  addTaskToProject,\r\n  deleteProject,\r\n  toggleTaskCompletion,\r\n});\r\n\r\n\n\n//# sourceURL=webpack://todo-app/./src/ProjectManager.js?\n}");

/***/ }),

/***/ "./src/StorageManager.js":
/*!*******************************!*\
  !*** ./src/StorageManager.js ***!
  \*******************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst STORAGE_KEY = 'todoAppData';\r\n\r\nfunction save(data) {\r\n  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));\r\n}\r\n\r\nfunction load() {\r\n  const raw = localStorage.getItem(STORAGE_KEY);\r\n  if (!raw) return null;\r\n  return JSON.parse(raw);\r\n}\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({ save, load });\r\n\n\n//# sourceURL=webpack://todo-app/./src/StorageManager.js?\n}");

/***/ }),

/***/ "./src/TaskManager.js":
/*!****************************!*\
  !*** ./src/TaskManager.js ***!
  \****************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _task_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./task.js */ \"./src/task.js\");\n\r\n\r\nconst TaskManager = (() => {\r\n  let tasks = [];\r\n\r\n  function addTask(title) {\r\n    const newTask = new _task_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"](title);\r\n    tasks.push(newTask);\r\n    return newTask;\r\n  }\r\n\r\n  function deleteTask(index) {\r\n    tasks.splice(index, 1);\r\n  }\r\n\r\n  function getTasks() {\r\n    return tasks;\r\n  }\r\n\r\n  function toggleTask(index) {\r\n    if (tasks[index]) {\r\n      tasks[index].toggle();\r\n    }\r\n  }\r\n\r\n  return {\r\n    addTask,\r\n    deleteTask,\r\n    getTasks,\r\n    toggleTask\r\n  };\r\n})();\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (TaskManager);\n\n//# sourceURL=webpack://todo-app/./src/TaskManager.js?\n}");

/***/ }),

/***/ "./src/index.js":
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _task_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./task.js */ \"./src/task.js\");\n/* harmony import */ var _TaskManager_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./TaskManager.js */ \"./src/TaskManager.js\");\n/* harmony import */ var _ProjectManager_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./ProjectManager.js */ \"./src/ProjectManager.js\");\n/* harmony import */ var _ui_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./ui.js */ \"./src/ui.js\");\n\r\n\r\nconst task1 = new _task_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"]('Build a Webpack project');\r\nconsole.log(task1); // Should log the task object\r\n\r\ntask1.toggle();\r\nconsole.log(`Completed: ${task1.completed}`); // Should now be true\r\n\r\n// //\r\n\r\n\r\n_TaskManager_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"].addTask('Learn JavaScript');\r\n_TaskManager_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"].addTask('Build a Todo App');\r\n\r\nconsole.log(_TaskManager_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"].getTasks());\r\n\r\n_TaskManager_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"].toggleTask(0);\r\nconsole.log('After toggling first task:', _TaskManager_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"].getTasks());\r\n\r\n_TaskManager_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"].deleteTask(1);\r\nconsole.log('After deleting second task:', _TaskManager_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"].getTasks());\r\n\r\n////\r\n\r\n\r\nconst inbox = _ProjectManager_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"].getProjects()[0];\r\nconsole.log('Default project:', inbox);\r\n\r\nconst workProject = _ProjectManager_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"].createProject('Work');\r\n_ProjectManager_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"].addTaskToProject(workProject.id, 'Finish report');\r\n_ProjectManager_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"].addTaskToProject(workProject.id, 'Email client');\r\n\r\nconsole.log('All projects:', _ProjectManager_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"].getProjects());\r\n\r\n////\r\n\r\n\r\n(0,_ui_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"])();\r\n\n\n//# sourceURL=webpack://todo-app/./src/index.js?\n}");

/***/ }),

/***/ "./src/project.js":
/*!************************!*\
  !*** ./src/project.js ***!
  \************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _task_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./task.js */ \"./src/task.js\");\n\r\n\r\nclass Project {\r\n  constructor(name, isDefault = false) {\r\n    this.id = Date.now().toString();\r\n    this.name = name;\r\n    this.tasks = [];\r\n    this.isDefault = isDefault;\r\n  }\r\n\r\n  addTask(title) {\r\n    const task = new _task_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"](title);\r\n    this.tasks.push(task);\r\n    return task;\r\n  }\r\n}\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Project);\n\n//# sourceURL=webpack://todo-app/./src/project.js?\n}");

/***/ }),

/***/ "./src/task.js":
/*!*********************!*\
  !*** ./src/task.js ***!
  \*********************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ Task)\n/* harmony export */ });\nclass Task {\r\n  constructor(title, completed = false) {\r\n    this.id = Date.now().toString();\r\n    this.title = title;\r\n    this.completed = completed;\r\n  }\r\n\r\n  toggle() {\r\n    this.completed = !this.completed;\r\n  }\r\n}\r\n\r\n\n\n//# sourceURL=webpack://todo-app/./src/task.js?\n}");

/***/ }),

/***/ "./src/ui.js":
/*!*******************!*\
  !*** ./src/ui.js ***!
  \*******************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _ProjectManager_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ProjectManager.js */ \"./src/ProjectManager.js\");\n\r\n\r\nlet currentProjectId = _ProjectManager_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"].getProjects()[0].id;\r\n\r\nfunction renderProjects() {\r\n  const projectList = document.getElementById('project-list');\r\n  projectList.innerHTML = '';\r\n\r\n  _ProjectManager_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"].getProjects().forEach(project => {\r\n    const li = document.createElement('li');\r\n    li.textContent = project.name;\r\n    li.dataset.id = project.id;\r\n    if (project.id === currentProjectId) li.style.fontWeight = 'bold';\r\n    li.addEventListener('click', () => {\r\n      currentProjectId = project.id;\r\n      renderProjects();\r\n      renderTasks();\r\n    });\r\n    projectList.appendChild(li);\r\n  });\r\n}\r\n\r\nfunction renderTasks() {\r\n  const taskList = document.getElementById('task-list');\r\n  taskList.innerHTML = '';\r\n\r\n  const project = _ProjectManager_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"].getProjectById(currentProjectId);\r\n  project.tasks.forEach(task => {\r\n    const li = document.createElement('li');\r\n    li.textContent = task.title;\r\n    taskList.appendChild(li);\r\n  });\r\n}\r\n\r\nfunction setupEventListeners() {\r\n  document.getElementById('add-project-btn').addEventListener('click', () => {\r\n    const name = document.getElementById('new-project-name').value.trim();\r\n    if (name) {\r\n      const newProject = _ProjectManager_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"].createProject(name);\r\n      currentProjectId = newProject.id;\r\n      renderProjects();\r\n      renderTasks();\r\n      document.getElementById('new-project-name').value = '';\r\n    }\r\n  });\r\n\r\n  document.getElementById('add-task-btn').addEventListener('click', () => {\r\n    const title = document.getElementById('new-task-title').value.trim();\r\n    if (title) {\r\n      _ProjectManager_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"].addTaskToProject(currentProjectId, title);\r\n      renderTasks();\r\n      document.getElementById('new-task-title').value = '';\r\n    }\r\n  });\r\n}\r\n\r\nfunction initUI() {\r\n  renderProjects();\r\n  renderTasks();\r\n  setupEventListeners();\r\n}\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (initUI);\r\n\n\n//# sourceURL=webpack://todo-app/./src/ui.js?\n}");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;