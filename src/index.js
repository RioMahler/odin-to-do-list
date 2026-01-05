import "./style.css";

class ToDo {
  constructor(title, description, dueDate, priority) {
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
  }
}

class Project {
  constructor(title, toDos) {
    this.title = title;
    this.toDos = toDos;
  }
}
