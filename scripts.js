// ejercicio 1



function pedirEdad(){
let edad = Number(prompt("dame tu edad"))
if(edad<18){
    return"ACCESO DENEGADO"
}
else if (edad>=18&&edad<=65){
    return"ACCESO PERMITIDO"
}
else if(edad>65){
        return"ACCESO senior"

}
else{
           return"NO ES UNA EDAD VALIDA"

}
}
// console.log(pedirEdad())

// ejercicio 2

function tablaMultiplicarPersonalizada(){

let numero = Number(prompt("dame un numero"))
if(numero<=0){
   console.log("NUMERO NO VALIDO")
}
else{
    for(let i=1;i<=10;i++){
        r= numero*i
       console.log(r)
    }
}
}
// console.log(tablaMultiplicarPersonalizada())

// ejercicio 3

function menu(opcion){
    if(opcion===1){
        return "has elegido Inicio"
    }
    else if(opcion===2){
                return "has elegido Productos"
    }
    else if(opcion===3){
                return "has elegido Contacto"
    }
    else{
        return "Opcion no valida"
    }
}
console.log(menu())