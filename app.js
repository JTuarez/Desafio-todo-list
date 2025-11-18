// ====== 1) ARREGLO INICIAL CON AL MENOS 3 TAREAS (Req. 6) ======
let tareas = [
  { id: 1, descripcion: "Estudiar JavaScript", completada: false },
  { id: 2, descripcion: "Hacer el desafío Todo List", completada: false },
  { id: 3, descripcion: "Repasar métodos de arreglos", completada: true },
];

// Para ir generando IDs nuevos
let nextId = 4;

// ====== 2) REFERENCIAS A ELEMENTOS DEL DOM ======
const inputTarea = document.getElementById("nueva-tarea");
const btnAgregar = document.getElementById("btn-agregar");
const tbodyTareas = document.getElementById("lista-tareas");
const spanTotal = document.getElementById("total-tareas");
const spanRealizadas = document.getElementById("tareas-realizadas");

// ====== 3) FUNCIÓN PARA RENDERIZAR LAS TAREAS EN LA TABLA ======
function renderTareas() {
  // Limpiar el tbody
  tbodyTareas.innerHTML = "";

  // Recorremos el arreglo (forEach o for...of) (Req. 6)
  tareas.forEach((tarea) => {
    const fila = document.createElement("tr");

    // Columna ID
    const colId = document.createElement("td");
    colId.textContent = tarea.id;

    // Columna descripción
    const colDesc = document.createElement("td");
    colDesc.textContent = tarea.descripcion;
    if (tarea.completada) {
      colDesc.classList.add("tarea-completada");
    }

    // Columna estado (checkbox o botón cambiar) (Req. 4)
    const colEstado = document.createElement("td");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = tarea.completada;
    checkbox.addEventListener("change", () => {
      cambiarEstadoTarea(tarea.id);
    });
    colEstado.appendChild(checkbox);

    // Columna acciones (botón eliminar) (Req. 2)
    const colAcciones = document.createElement("td");
    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";
    btnEliminar.classList.add("btn-accion", "btn-eliminar");
    btnEliminar.addEventListener("click", () => {
      eliminarTarea(tarea.id);
    });
    colAcciones.appendChild(btnEliminar);

    // Agregar columnas a la fila
    fila.appendChild(colId);
    fila.appendChild(colDesc);
    fila.appendChild(colEstado);
    fila.appendChild(colAcciones);

    // Agregamos la fila al tbody
    tbodyTareas.appendChild(fila);
  });

  // Actualizar los contadores (Req. 3 y Req. 5)
  actualizarResumen();
}

// ====== 4) AGREGAR TAREA (Req. 1) ======
function agregarTarea() {
  const descripcion = inputTarea.value.trim();

  if (descripcion === "") {
    alert("Por favor, escribe una descripción para la tarea.");
    return;
  }

  const nuevaTarea = {
    id: nextId++,
    descripcion: descripcion,
    completada: false, // Pista del PDF: iniciar en false
  };

  // Agregamos al arreglo (push) y luego renderizamos
  tareas.push(nuevaTarea);

  // Limpiamos input
  inputTarea.value = "";
  inputTarea.focus();

  renderTareas();
}

// Click en botón "Agregar tarea"
btnAgregar.addEventListener("click", agregarTarea);

// Permitir agregar con tecla Enter en el input
inputTarea.addEventListener("keyup", (event) => {
  if (event.key === "Enter") {
    agregarTarea();
  }
});

// ====== 5) ELIMINAR TAREA (Req. 2) ======
function eliminarTarea(id) {
  // Usamos filter para dejar todas las tareas excepto la que tiene ese id
  tareas = tareas.filter((tarea) => tarea.id !== id);
  renderTareas();
}

// ====== 6) CAMBIAR ESTADO DE TAREA (Req. 4) ======
function cambiarEstadoTarea(id) {
  // Buscamos la tarea por id (find)
  const tarea = tareas.find((t) => t.id === id);
  if (tarea) {
    tarea.completada = !tarea.completada;
  }
  renderTareas();
}

// ====== 7) ACTUALIZAR RESUMEN: TOTAL Y REALIZADAS (Req. 3 y 5) ======
function actualizarResumen() {
  // Total de tareas
  spanTotal.textContent = tareas.length;

  // Total de tareas realizadas (Hint del PDF: filtrar y contar)
  const realizadas = tareas.filter((tarea) => tarea.completada).length;
  spanRealizadas.textContent = realizadas;
}

// ====== 8) INICIALIZAR PANTALLA CON LAS 3 TAREAS INICIALES ======
renderTareas();
