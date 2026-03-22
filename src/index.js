import "./style.css";
import { displayProjects } from "./display";

class ToDo {
  constructor(title, description, dueDate, priority, project) {
    this.id = crypto.randomUUID();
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

function formHandler() {
  const projects = [];

  function initialize() {
    handleFormButtons();
    handleSubmitProjectButton();
    handleSubmitToDosButton();
    projects.push(new Project("Unnamed Project", []));
  }

  function handleFormButtons() {
    const newToDoBtn = document.getElementById("newToDoBtn");
    const newToDoDialog = document.getElementById("newToDo");

    newToDoBtn.addEventListener("click", () => newToDoDialog.showModal());

    const newProjectBtn = document.getElementById("newProjectBtn");
    const newProjectDialog = document.getElementById("newProject");

    newProjectBtn.addEventListener("click", () => newProjectDialog.showModal());

    return { newProjectDialog, newToDoDialog };
  }

  function handleSubmitProjectButton() {
    const submitBtn = document.getElementById("projectsSubmit");
    const projectForm = submitBtn.closest("form");
    projectForm.addEventListener("submit", makeProjects);
  }

  function handleSubmitToDosButton() {
    const submitBtn = document.getElementById("toDosSubmit");
    const todoForm = submitBtn.closest("form");
    todoForm.addEventListener("submit", makeToDos);
  }

  function getInputsProjects() {
    const projectTitle = document.getElementById("projectName");
    return { projectTitle };
  }

  function getInputsToDos() {
    const title = document.getElementById("title");
    const description = document.getElementById("description");
    const dueDate = document.getElementById("dueDate");
    const priority = document.getElementById("priority");
    const project = document.getElementById("project");
    return { title, description, dueDate, priority, project };
  }

  function makeProjects(event) {
    event.preventDefault();
    const { projectTitle } = getInputsProjects();
    const { newProjectDialog } = handleFormButtons();
    projects.push(new Project(projectTitle.value, []));
    newProjectDialog.close();
    displayProjects(projects);
  }

  function makeToDos(event) {
    event.preventDefault();
    const { title, description, dueDate, priority, project } = getInputsToDos();

    const { newToDoDialog } = handleFormButtons();
    const projectName = project.value;
    const projectExists = projects.find((p) => p.title === projectName);

    if (projectExists) {
      projectExists.toDos.push(
        new ToDo(
          title.value,
          description.value,
          dueDate.value,
          priority.value,
          project.value,
        ),
      );
      displayProjects(projects);
    }

    newToDoDialog.close();
  }

  return {
    handleFormButtons,
    handleSubmitProjectButton,
    handleSubmitToDosButton,
    getInputsProjects,
    getInputsToDos,
    initialize,
  };
}

const forms = formHandler();

forms.initialize();
