console.log("--control de acceso")
function edad(a) {
    if (a < 18) {
        console.log("Acceso denegado")
    } else if (a >= 18 && a <= 65) {
        console.log("Acceso permitido")
    } else if (a >= 65) {
        console.log("Acceso senior")
    } else {
        console.log("no es una edad")
    }
    return a
}

console.log(edad(5))
console.log(edad(38))
console.log(edad(66))


console.log("--tabla de multiplicar personalizada")

function Tablamultiplicar(m) {
    if (m <= 0) {
        console.log('numero no valido')
        return

    } else {
        for (let i = 1; i <= 10; i++) {
            console.log(m + ' x ' + i + ' = ' + m * i)
        }

    }

}

console.log(Tablamultiplicar(10))