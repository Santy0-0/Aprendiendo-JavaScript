/* Destructing */

const producto = {
    nombreProducto : "Monitor 20 pulgadas",//Se separan con comas
    precio:300,
    disponible:true//Propiedad o llave del objeto
}

//Forma anterior
//const precioProducto = producto.precio
//const nombreProducto = producto.nombreProducto

//console.log(precioProducto)
//console.log(nombreProducto)

/* Destructing */

//const{precio}=producto
//const{nombreProducto}=producto
const{precio, nombreProducto}=producto//Forma abreviada

console.log(precio)
console.log(nombreProducto)

