// Obtener elementos del HTML
const input =document.getElementById("text");
const button=document.getElementById("Boton")
const list=document.getElementById("TaskList")



// Evento al hacer clic en el botón
button.addEventListener("click", () => {

    const contenido = input.value;
    if (contenido == "") return;

    const li = document.createElement("li"); // ✅ primero

    const texto = document.createElement("span");
    texto.textContent = contenido;

    const eliminar = document.createElement("button");
    eliminar.textContent = "X";

    eliminar.addEventListener("click", () => {
        li.remove(); // ✅ ahora sí existe
    });

    li.appendChild(texto);
    li.appendChild(eliminar);
    list.appendChild(li);

    input.value = "";
});