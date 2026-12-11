const cursos = ["Programacion web", "Essential 1", "Estructura de Datos", "Cálculo"];

console.log(cursos);
console.log(cursos[0]);
console.log(cursos[2]);
console.log(cursos.length);

cursos.push("Base de Datos");
console.log(cursos);

cursos.pop();
console.log(cursos);

for (let i = 0; i < cursos.length; i++) {
    console.log(i + 1 + "." + cursos[i]);
}

for (const curso of cursos) {
    console.log(curso);
}

const notas = [14, 16, 12, 18, 10];

let suma = 0;
for (const nota of notas) {
    suma = suma + nota;
}

const promedio = suma / notas.length;
console.log("Promedio: " , promedio);

if (promedio >= 13) {
    console.log("Aprobado");
}else {
    console.log("Reprobado");
}

const lista = document.getElementById("lista");
const resumen = document.getElementById("resumen");

for (const curso of cursos) {
    const item = document.createElement("li");
    item.textContent = curso;
    lista.appendChild(item);
}

resumen.textContent = "Total de cursos: " + cursos.length;

const entrada = document.getElementById("entrada");
const botonAgregar = document.getElementById("agregar");
const tareas = document.getElementById("tareas");

botonAgregar.addEventListener("click", function() {
    // aqui va lo que pasa al hacer click en el boton
    const texto = entrada.value;

    if (texto.trim() === "") {
        return; // No agregar tareas vacías
    }

    const item = document.createElement("li");
    item.textContent = texto;
    tareas.appendChild(item);

    entrada.value = "";
});