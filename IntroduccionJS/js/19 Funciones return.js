/* Funciones que retornan valores */

function suma(n1, n2){
    return n1 + n2;
}

const resultado = suma(1,2)

console.log(resultado)


/* Otro ejemplo */

let total = 0;

function agregarCarrito(precio){
    return total+=precio;
}

function calcularImpuesto(total){
    return total*1.16
}

total=agregarCarrito(200);
total=agregarCarrito(400);
const totalAPagar=calcularImpuesto(total)

console.log(total);
console.log(`El total a pagar con impuestos es de: $${totalAPagar}`);

