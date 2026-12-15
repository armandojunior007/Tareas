function agregarTarea() {

    const input = document.getElementById("tarea");
    const lista = document.getElementById("lista");

    if (input.value.trim() === "") {
        alert("Escribe una tarea");
        return;
    }

    // Crear un nuevo elemento li
    const nuevaTarea = document.createElement("li");

    // Añadir el texto de la tarea
    nuevaTarea.textContent = input.value;

    // Crear el botón borrar
    const botonBorrar = document.createElement("button");

    botonBorrar.textContent = "Borrar";

    // Al pulsar, eliminar la tarea
    botonBorrar.addEventListener("click", function() {
        lista.removeChild(nuevaTarea);
    });

    // Añadir el botón a la tarea
    nuevaTarea.appendChild(botonBorrar);

    // Añadir la tarea a la lista
    lista.appendChild(nuevaTarea);

    // Limpiar el input
    input.value = "";
}