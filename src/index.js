import "./style.css";

class ToDo {
  constructor(title, description, dueDate, priority, project) {
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
    this.project = project;
  }
}

class Project {
  constructor(title, toDos) {
    this.title = title;
    this.toDos = toDos;
  }
}

function initializeForms() {
  const newToDoBtn = document.getElementById("newToDoBtn");
  const newToDoForm = document.getElementById("newToDo");

  newToDoBtn.addEventListener("click", () => newToDoForm.showModal());

  const newProjectBtn = document.getElementById("newProjectBtn");
  const newProjectForm = document.getElementById("newProject");

  newProjectBtn.addEventListener("click", () => newProjectForm.showModal());
}
