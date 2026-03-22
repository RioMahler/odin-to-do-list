export function displayProjects(projects) {
  const container = document.getElementById("container");
  container.textContent = "";
  projects.forEach((element) => {
    let div = document.createElement("div");
    let title = document.createElement("h2");
    document.body.appendChild(div);
    div.appendChild(title);
    title.textContent = element.title;
  });
}

function displayToDos() {}
