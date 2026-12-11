console.log("Hola desde JavaScript");

let nombre = "Daniel";
const anio = 2026;
let nota = 14;

console.log(nombre);
console.log(anio);
console.log(nota + 2);  

if (nota >= 13) {
    console.log("Aprobado");
}else {
    console.log("Desaprobado");
}

function promedio(a, b ,c) {
    return (a + b + c) / 3;
}

console.log(promedio(14, 16, 12));
console.log(promedio(10, 11, 9));

const boton = document.getElementById("boton");
const mensaje = document.getElementById("mensaje");

boton.addEventListener("click", () => {
    mensaje.textContent = "¡Funcionó! Hiciste clic.";
});

let clics = 0;
boton.addEventListener("click", () => {
    clics++;
    mensaje.textContent = `¡Funcionó! Hiciste clic ${clics} veces.`;
    if (clics >= 10) {
        mensaje.textContent = "¡Llegaste a 10 clics!";
    }
});

const boton2 = document.getElementById("boton2");
boton2.addEventListener("click", () => {
    document.body.style.backgroundColor = "lightblue";
});