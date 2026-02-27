let edad = Number(prompt("Introduce tu edad:"));

if (edad < 18) {
    console.log("Acceso denegado");
} else if (edad >= 18 && edad <= 65) {
    console.log("Acceso permitido");
} else if (edad > 65) {
    console.log("Acceso senior");
} else {
    console.log("Edad no válida");
}

let numero = Number(prompt("Introduce un número:"));

if (numero <= 0 || isNaN(numero)) {
    console.log("Número no valido");
} else {
    for (let i = 1; i <= 10; i++) {
        console.log(numero + " x " + i + " = " + (numero * i));
    }
}

function menu(opcion) {
    if (opcion === 1) {
        return "Has elegido Inicio";
    } else if (opcion === 2) {
        return "Has elegido Productos";
    } else if (opcion === 3) {
        return "Has elegido Contacto";
    } else {
        return "Opción no válida";
    }
}

console.log(menu(1));
console.log(menu(2));
console.log(menu(3));
console.log(menu(4));
