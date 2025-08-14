export default class Task {
  constructor(title, completed = false) {
    this.id = Date.now().toString();
    this.title = title;
    this.completed = completed;
  }

  toggle() {
    this.completed = !this.completed;
  }
}

