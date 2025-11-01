const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function afficherTaches() {
  taskList.innerHTML = "";

  tasks.forEach((tache, index) => {
    const li = document.createElement("li");
    li.textContent = tache.text;

    if (tache.completed) li.classList.add("completed");

    li.addEventListener("click", () => {
      tache.completed = !tache.completed;
      sauvegarder();
      afficherTaches();
    });

    const supprimer = document.createElement("span");
    supprimer.textContent = "✖";
    supprimer.classList.add("delete");
    supprimer.addEventListener("click", (e) => {
      e.stopPropagation(); // évite le clic sur la tâche
      tasks.splice(index, 1);
      sauvegarder();
      afficherTaches();
    });

    li.appendChild(supprimer);
    taskList.appendChild(li);
  });
}

function sauvegarder() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

addBtn.addEventListener("click", () => {
  const texte = input.value.trim();
  if (texte === "") return;

  tasks.push({ text: texte, completed: false });
  input.value = "";
  sauvegarder();
  afficherTaches();
});

afficherTaches();
