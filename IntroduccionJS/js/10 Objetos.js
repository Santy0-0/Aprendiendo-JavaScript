//Objetos

const nombreProducto = "Monitor 20 pulgadas"
const precio = 300
const disponible = true

const producto = {
    nombreProducto : "Monitor 20 pulgadas",//Se separan con comas
    precio:300,
    disponible:true//Propiedad o llave del objeto
}

console.log(producto)

console.log(producto.nombreProducto)
console.log(producto.precio)
console.log(producto.disponible)//con un punto despues del objeto se puede acceder a sus propiedades

console.log(producto['nombreProducto'])//Forma menos usual de usar una propiedad

/* Editar */

//Agregar nuevas propiedades
producto.imagen='imagen.jpg'

//Eliminar propiedades
delete producto.disponible
console.log(producto)

