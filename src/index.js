const newProjectBtn = document.getElementById("newProjectBtn");
const body = document.querySelector("body");
const form = document.querySelector("dialog");
const newToDoBtn = document.getElementById("newToDoBtn");

newToDoBtn.addEventListener("click", () => form.showModal());
newProjectBtn.addEventListener("click", addNewProject);

const title = document.getElementById("title");
const description = document.getElementById("description");
const dueDate = document.getElementById("dueDate");

const submit = document.getElementById("submit");
submit.addEventListener("click", createToDo);

function createToDo() {
  let toDo = new ToDo(title.value, description.value, dueDate.value, "high");
  console.log(toDo);
  form.close();
}

class ToDo {
  constructor(title, description, dueDate, priority) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
  }
}

const toDoList = {};

function addToDo(title, description, dueDate, priority) {
  const toDo = new ToDo(title, description, dueDate, priority);
  toDoList[title] = toDo;
  console.log(toDoList);
}

function addNewProject() {
  newProjectBtn.remove();
  const unnamedProject = document.createElement("input");
  const container = document.createElement("div");
  body.appendChild(container);
  container.appendChild(unnamedProject);
  unnamedProject.focus();
  unnamedProject.addEventListener("keyup", function (event) {
    nameProject(event, container);
  });
  body.appendChild(newProjectBtn);
}

function nameProject(event, container) {
  if (event.key === "Enter") {
    let value = event.target.value;
    event.target.remove();
    newProjectBtn.remove();
    let namedProject = document.createElement("h2");
    namedProject.addEventListener("dblclick", function (event) {
      renameProject(event);
    });
    container.append(namedProject);
    namedProject.textContent = value;
    body.append(newProjectBtn);
  }
}

function renameProject(event) {
  event.target.contentEditable = true;
  event.target.focus();
  event.target.addEventListener("blur", function (event) {
    makeNotEditable(event);
  });
}

function makeNotEditable(event) {
  event.target.contentEditable = false;
  event.target.removeEventListener("blur", function (event) {
    makeNotEditable(event);
  });
}

addToDo("Hey", "HeyHey", "Hey", "Hey");
addToDo("Ney", "HeyHey", "Hey", "Hey");
addToDo("Bay", "HeyHey", "Hey", "Hey");
