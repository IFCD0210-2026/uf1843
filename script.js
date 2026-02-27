// ejercico 1
console.log("Ejercico 1")
let edad = prompt("tu edad: ")
if (edad < 18) {
    console.log("Acceso denegado")
}
else if (edad = 18 && edad <= 65) {
    console.log("Acceso permitido")
}
else if (edad > 65) {
    console.log("Acceso senior")
}
else {
    console.log("inválido")
}
//Ejercico 2
console.log("Ejercico 2")
let numero = prompt("ingresa un número")
function tablaMultiplicar(numero) {
    if (numero <= 0) {
        console.log("Número no válido")
    }
    else if (numero > 0) {

        for (let x = 1; x >= 10; x++) {
            console.log(numero * x)
        }
    }
    else {
        console.log("No es un número")
    }
}
tablaMultiplicar
// ejercico 3
function menu(opcion) {
    switch (menu) {
        case 1:
            console.log("Has elegido Inicio")
            break
        case 2:
            console.log("Has elegido Productos")
            break
     case 3 :
    console.log("Has elegido Productos")
    break
    }
}


