"use strict"//nos hace corregir los errores como querer agregar una propiedad cuando no se puede

const producto = {//Solo se pueden modificar los const si son objetos
    nombreProducto : "Monitor 20 pulgadas",//Se separan con comas
    precio:300,
    disponible:true//Propiedad o llave del objeto
}
Object.freeze(producto)//evita que se puedan agregar propiedades

producto.imagen = 'imagen.jpg'

console.log(Object.isFrozen(producto))

console.log(producto)