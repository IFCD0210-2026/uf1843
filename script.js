// EJERCICIO 1 -- Control de acceso

let edad = parseInt(prompt("Dime tu edad gato"));


function accersoEdades(a) {
    if (a < 18) {
        return "Acceso denegado";
    } else if (a >= 18 && a <= 65) {
        return "Acceso permitido";
    } else if (a > 65) {
        return "Acceso senior";
    }
}

console.log(accersoEdades(edad));

// EJERCICIO 2 -- Tabla de multiplicar personalizada

let usuarioNumero = parseInt(prompt("Ahora dame un numero de usuario"));

function numero(a) {

    let cumulador = "";

    if (a <= 0) {
        console.log("Numero no valido");
    } else {
        for (i = 1; i <= 10; i++) {
            cumulador += a + "x" + i + "=" + a * i + "\n";
        }
        return cumulador;
    }
}

console.log(numero(usuarioNumero));

// EJERCICIO 3 -- Sistema de menú con función
let opcion1 = parseInt(prompt("Ahora otro numero para no se que"));

function menu(opcion) {
    switch (opcion) {
        case 1:
            return "Has elegido Inicio";
            break;
        case 2:
            return"Has elegido Productos";
            break;
        case 3:
            return "Has elegido Contacto";
            break;
        default:
            return "Opcion no valida";
            break;
    }
}

console.log(menu(opcion1));