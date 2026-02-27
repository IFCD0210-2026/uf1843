// Ejercicio 1

// let edad = prompt("Ingrese su edad: ")
// if(edad < 18 ){
//     console.log("Acceso denegado")
// } else if (edad >= 18 && edad <= 65) {
//  console.log("Acceso permitido")
// } else{
//     console.log("Acceso senior")
// }

// Ejercicio 1

// function controlAcceso(edad) {
//     let edadUsuario = prompt("Ingrese su edad:");
//     edadUsuario = parseInt(edadUsuario); 

//     if (edadUsuario < 18) {
//         return "Acceso denegado";
//     } else if (edadUsuario >= 18 && edadUsuario <= 65) {
//         return "Acceso permitido";
//     } else {
//         return "Acceso senior";
//     }
// }

// console.log(controlAcceso(16)); 

// ejercicio2 
// function tablaPersonalizada() {
//     let numero = (prompt("Ingresa un número:"));

//     if (numero <= 0) {
//         console.log("Número no válido"); // holas :D --> un salu2 sin la s al final
//     } else {
//         for (let i = 1; i <= 10; i++) {
//             console.log(numero + " x " + i + " = " + (numero * i));
//         }
//     }
// }

// tablaPersonalizada();

// ejercicio 3 

function menu(opcion){
    if (opcion===1){
        return "has elegido inicio"
    } else if (opcion ===2) {
        return "has elegido productos"
    } else if( opcion === 3){
        return "has elegido contacto"
    } else {
        return "Opcion no valida" 
    }
}

console.log(menu(1)) // has elegido inicio - prueba
console.log(menu(2)) // has elegido productos B)
console.log(menu(3)) // has elegido contacto :D
console.log(menu(4)) //  no existe brou 