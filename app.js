const tareaInput = document.querySelector("#tareaInput");
const btnAgregar = document.querySelector("#btnAgregar");
const listaTareas = document.querySelector("#listaTareas");

const limpiarInput = function () {
  tareaInput.value = "";
  tareaInput.focus();
};

function agregarTarea() {
  const texto = tareaInput.value.trim();

  if (texto === "") return;

  const li = crearElementoTarea(texto);
  listaTareas.appendChild(li);
  limpiarInput();
}

function crearElementoTarea(texto) {
  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = texto;

  const btnBorrar = document.createElement("button");
  btnBorrar.type = "button";
  btnBorrar.textContent = "X";

  span.addEventListener("click", () => gestionarCompletada(li));

  btnBorrar.addEventListener("click", () => eliminarTarea(li));

  li.appendChild(span);
  li.appendChild(btnBorrar);

  return li;
}

const gestionarCompletada = function (li) {
  li.classList.toggle("completada");
};

function eliminarTarea(li) {
  li.remove();
}

btnAgregar.addEventListener("click", () => {
  agregarTarea();
});
