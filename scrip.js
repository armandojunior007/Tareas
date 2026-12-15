function agregarTarea() {

    
    const input = document.getElementById("tarea");
    const lista = document.getElementById("lista");

    if (input.value.trim() === "") {
        alert("Escribe una tarea");
        return;
    }

    const nuevaTarea = document.createElement("li");

    nuevaTarea.textContent = input.value;

    lista.appendChild(nuevaTarea);

    input.value = "";
}