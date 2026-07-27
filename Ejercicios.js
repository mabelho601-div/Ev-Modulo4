//===================================================
// 1.- Introducción al lenguaje JavaScript
//===================================================

console.log("=== Iniciando Aplicación de Consola ===");
console.log("Bienvenido/a a la plataforma de aprendizaje interactiva.");

let nombreUsuario = prompt("Por favor, ingresa tu nombre:");
if (nombreUsuario === null || nombreUsuario === "") {
    nombreUsuario = "Estudiante";
}

alert(`¡Hola, ${nombreUsuario}! Bienvenido/a a la aplicación de prácticas.`)


//===================================================
// 2.- Variables, expresiones y sentencias condicionales
// 4.- Funciones en JavaScript
//===================================================

const sumar = (a, b) => a + b;
const restar = (a, b) => a - b;
const multiplicar = (a, b) => a * b;
const dividir = (a, b) => (b !== 0 ? a / b : "Error: División por cero");

function ejecutarCalculadora() {
    console.log("\n--- Ejecutando Calculadora ---");

    let num1 = parseFloat(prompt("Ingresa el primer número para calcular"));
    let num2 = parseFloat(prompt("Ingresa el segundo número para calcular"));
    let operacion = prompt("Elija una operación: sumar, restar, multiplicar, dividir").toLowerCase();

    if (isNaN(num1) || isNaN(num2)) {
        alert("Por favor, ingrese números válidos.");
        console.error("Error: Entrada no numérica.");
        return;
    }

    let resultado;

    switch (operacion) {

        case "sumar":
            resultado = sumar(num1, num2);
            break;

        case "restar":
            resultado = restar(num1, num2);
            break;

        case "multiplicar":
            resultado = multiplicar(num1, num2);
            break;

        case "dividir":
            resultado = dividir(num1, num2);
            break;

        default:
            alert("Operación no válida.");
            return;
    }

    alert(`El resultado de ${operacion} entre ${num1} y ${num2} es: ${resultado}`);
    console.log(`Operación: ${operacion} | Valores: ${num1} y ${num2} | Resultado: ${resultado}`);
}

ejecutarCalculadora();


//===================================================
// 3.- Arreglos y ciclos
//===================================================

console.log("\n--- Arreglos y cilos: Notas de Estudiantes ---");

const notas = [6, 5, 5.5, 6.7, 4, 3.8, 4.8];

console.log("Recorriendo lista de notas con ciclo FOR:");
for (let i = 0; i < notas.length; i++) {
    console.log(`Nota ${i + 1}: ${notas[i]}`);
}

console.log("\nRecorriendo lista de notas con ciclo WHILE:");
let contador = 0;
while (contador < notas.length) {
    console.log(`Elemento índice ${contador}: ${notas[contador]}`);
    contador++;
}

function filtrarAprobados(notas) {
    return notas.filter(nota => nota >= 4);
}

const notasAprobadas = filtrarAprobados(notas);
console.log("\nNotas aprobadas (filtradas >= 4):", notasAprobadas);


//===================================================
// 5.- Conceptos Básicos de Objetos en JavaScript
//===================================================

console.log("\n--- Demostración de Objetos: Notas del curso ---");

const estudianteEjemplo = {
    nombre: "Mabel",
    edad: 32,
    curso: "FrontEnd",
    notas: [5.5, 7, 6.3],


    obtenerPromedio: function () {
        const suma = this.notas.reduce((acc, curr) => acc + curr, 0);
        return (suma / this.notas.length).toFixed(2);

    },

    presentarse: function () {
        return `Hola, soy ${this.nombre}, estudiante del curso ${this.curso}.`;
    }
};

console.log(estudianteEjemplo.presentarse());
console.log(`Promedio de ${estudianteEjemplo.nombre}: ${estudianteEjemplo.obtenerPromedio()}`);

const listaEstudiantes = [
    { nombre: "Rodolfo", curso: "FrontEnd", nota: 6.8 },
    { nombre: "Catalina", curso: "FrontEnd", nota: 6.5 },
    { nombre: "Rodrigo", curso: "FrontEnd", nota: 5.7 },
    { nombre: "Silvana", curso: "FrontEnd", nota: 6 },
    { nombre: "Lucas", curso: "FrontEnd", nota: 7 },
];

console.log("\nLista de estudiantes (usando forEach):");
listaEstudiantes.forEach(estudiante => {
    console.log(`Estudiante: ${estudiante.nombre} | Nota: ${estudiante.nota}`);
});

const reportesEstudiantes = listaEstudiantes.map(estudiante => {
    const estado = estudiante.nota >= 4 ? "Aprobado" : "Reprobado";
    return `${estudiante.nombre} - ${estado}`;
});

console.log("\nReporte de aprobación (usando map):");
console.log(reportesEstudiantes);