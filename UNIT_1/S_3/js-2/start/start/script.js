/*
  REGOLE
  - Continua quello che hai iniziato stamani in classe.
  - Niente eventi (li vediamo domani): chiama le funzioni dalla console o all'avvio.
  - Solo const/let, mai var. Solo querySelector/querySelectorAll per il DOM.
*/

/* SCRIVI QUI LE TUE FUNZIONI:
   1. Modifica aggiungiTask per accettare priorita
   2. Aggiungi bottone Elimina su ogni task
   6. evidenzia(indice) / togliEvidenza(indice)
   7. data automatica nel task
   8. contaPerPriorita()
*/

const input = document.querySelector("#nuovo-task");
const selectPrio = document.querySelector("#prio-select");
const button = document.querySelector("#bottone-aggiungi");
const bin = document.querySelector("#bin");
const ul = document.querySelector("#lista-task");
const contatore = document.querySelector("#contatore");

// carico i task salvati: array di { id, testo, priorita, data }
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function salva() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  contatore.textContent = tasks.length;
}

function creaLi(task) {
  const li = document.createElement("li");
  li.classList.add(`priorita-${task.priorita}`);

  const testo = document.createElement("span");
  testo.textContent = task.testo;

  const badge = document.createElement("span");
  badge.classList.add("badge");
  badge.textContent = task.priorita;

  const data = document.createElement("span");
  data.classList.add("data");
  data.textContent = task.data;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Elimina";
  deleteBtn.addEventListener("click", () => eliminaTask(task.id, li));

  li.append(testo, badge, data, deleteBtn);
  return li;
}

function aggiungiTask(testo, priorita) {
  const task = {
    id: Date.now(), 
    testo,
    priorita,
    data: new Date().toLocaleString("it-IT"),
  };

  tasks.push(task);
  salva();
  ul.appendChild(creaLi(task));
}

function eliminaTask(id, li) {
  const indice = tasks.findIndex((t) => t.id === id);
  if (indice !== -1) {
    tasks.splice(indice, 1); 
    salva();                 
  }
  li.remove();               
}

button.addEventListener("click", () => {
  const testo = input.value.trim();
  if (testo === "") return;

  aggiungiTask(testo, selectPrio.value);
  input.value = "";
});

// CESTINO
bin.addEventListener("click", () => {
  tasks = [];
  localStorage.removeItem("tasks");
  ul.innerHTML = "";
  contatore.textContent = 0;
});

//Rigenera la lista all'avvio
tasks.forEach((task) => ul.appendChild(creaLi(task)));
contatore.textContent = tasks.length;