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
    displayToDos(element, toDosContainer);
  });
}

function displayToDos(project, toDosContainer) {
  project.toDos.forEach((element) => {
    let title = document.createElement("h3");
    let description = document.createElement("p");
    let dueDate = document.createElement("p");
    let priority = document.createElement("p");
    description.textContent = element.description;
    title.textContent = element.title;
    dueDate.textContent = element.dueDate;
    priority.textContent = element.priority;

    toDosContainer.append(title, dueDate, priority, description);
  });
}
