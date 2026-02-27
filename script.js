//Ejercicio 1

// let user = parseInt(prompt("Ingrese su edad:"))

// function mostrarEdad(user) {
//     if (user < 18) {
//         return  "Acceso denegado"
//     } else if (user >= 18 && user <= 65) {
//         return "Acceso permitido"
//     } else if (user > 65) {
//         return "Acceso senior"
//     } else {
//         return "dato incorrecto"
//     }
// }

// console.log(mostrarEdad(user))



//Ejercicio 2

// let ej2= parseInt(prompt("Ingrese un numero: "))

// function tablaMultiplicar(ej2){
//     if(ej2 > 0){
//         for(let i = 1; i <= 10; i++){
//             let resultado = ej2 * i
//             let x = "" + ej2 + " x " + i + " = " + resultado
//             console.log(x) 
//         }
//         return 
//     }else{
//         return "numero no valido"
//     }
// }

// console.log(tablaMultiplicar(ej2))

//Ejercicio 3

function menu(opcion){
    switch(opcion){
        case 1:
            return "has elegido inicio"
        case 2:
            return "Has elegido Productos"
        case 3:
            return "Hae elegido contacto"
        default:
            return "opcion no valida"
    }
}

console.log(menu(1))
console.log(menu(2))
console.log(menu(4))