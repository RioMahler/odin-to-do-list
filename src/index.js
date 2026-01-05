import "./style.css";

const newProjectBtn = document.getElementById("newProjectBtn");
const body = document.querySelector("body");
const form = document.querySelector("dialog");
const newToDoBtn = document.getElementById("newToDoBtn");

newToDoBtn.addEventListener("click", () => form.showModal());
newProjectBtn.addEventListener("click", addNewProject);

const title = document.getElementById("title");
const description = document.getElementById("description");
const dueDate = document.getElementById("dueDate");
const priority = document.getElementById("priority");

const submit = document.getElementById("submit");
submit.addEventListener("click", createToDo);

function createToDo(event) {
  let toDo = new ToDo(
    title.value,
    description.value,
    dueDate.value,
    priority.value
  );
  console.log(toDo);
  form.close();
  addToDo(toDo.title, toDo.description, toDo.dueDate, toDo.priority);
  event.preventDefault();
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

function addToDo(title, description, dueDate, priority) {
  const toDoTitle = document.createElement("h3");
  toDoTitle.textContent = title;
  const toDoDescription = document.createElement("p");
  toDoDescription.textContent = description;
  const toDoDueDate = document.createElement("p");
  toDoDueDate.textContent = dueDate;
  const toDoPriority = document.createElement("select");
  const high = document.createElement("option");
  const medium = document.createElement("option");
  const low = document.createElement("option");
  const label = document.createElement("label");
  label.textContent = "Priority: ";
  high.value = "high";
  medium.value = "medium";
  low.value = "low";
  high.textContent = "High";
  medium.textContent = "Medium";
  low.textContent = "Low";
  let priorityArr = [high, medium, low];
  for (let i = 0; i < priorityArr.length; i++) {
    if (priority == priorityArr[i].value) {
      priorityArr[i].selected = true;
    }
  }
  body.append(toDoTitle, toDoDescription, toDoDueDate, label, toDoPriority);
  toDoPriority.append(high, medium, low);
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
