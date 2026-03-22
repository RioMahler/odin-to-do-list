export function displayProjects(projects) {
  const container = document.getElementById("container");
  container.textContent = "";
  projects.forEach((element) => {
    let div = document.createElement("div");
    let title = document.createElement("h2");
    let toDosContainer = document.createElement("div");
    container.appendChild(div);
    div.append(title, toDosContainer);
    title.textContent = element.title;
    displayToDos(element, toDosContainer, projects);
  });
}

function displayToDos(project, toDosContainer, projects) {
  project.toDos.forEach((element) => {
    let title = document.createElement("h3");
    let description = document.createElement("p");
    let dueDate = document.createElement("p");
    let priority = document.createElement("p");
    let deleteBtn = document.createElement("button");
    let thisContainer = document.createElement("div");
    thisContainer.dataset.id = element.id;
    description.textContent = element.description;
    title.textContent = element.title;
    dueDate.textContent = element.dueDate;
    priority.textContent = element.priority;
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", (e) => {
      deleteToDo(e, projects);
    });

    toDosContainer.appendChild(thisContainer);
    thisContainer.append(title, dueDate, priority, description, deleteBtn);
  });
}

function deleteToDo(event, projects) {
  for (let i = 0; i < projects.length; i++) {
    for (let j = 0; j < projects[i].toDos.length; j++) {
      if (event.target.parentElement.dataset.id == projects[i].toDos[j].id) {
        event.target.parentElement.remove();
        projects[i].toDos.splice(j, 1);
        break;
      }
    }
  }

  console.log(projects);
}
