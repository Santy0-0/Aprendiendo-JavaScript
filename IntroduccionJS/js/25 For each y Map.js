/* For each y Map */
const carrito = [
    {nombre: "Monitor 20 pulgadas",precio: 500},
    {nombre: "Television 50 pulgadas",precio: 700},
    {nombre: "Tablet",precio: 300},
    {nombre: "Audifonos",precio: 200},
    {nombre: "Teclado",precio: 50},
    {nombre: "Celular",precio: 500},
    {nombre: "Bocinas",precio: 300},
    {nombre: "Laptop",precio: 800},
]
/* For each (Su duncion es mostrar en consola los resultados)*/
carrito.forEach(function(producto){//Al colocar producto creamos un parametro que hara que se imprima todo el contenido de carrito
    console.log(producto.precio)
})
//Es lo mismo (Los que son fction se pueden remplazar por esta sintaxis)
carrito.forEach(producto => console.log(producto.nombre))

/* Map (Su funcion es crear nuevos arreglos)*/ 
const arreglo= carrito.map(producto => producto.nombre)

console.log(arreglo)
//Se pueden dar nuevos formatos
 
const arreglo2= carrito.map(producto => `${producto.nombre} - ${producto.precio}`)
console.log(arreglo2)