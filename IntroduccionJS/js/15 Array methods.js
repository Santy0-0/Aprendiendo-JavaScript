/* Array methods */

const meses = ['Enero','Febrero','Marzo','Abril','Mayo']

const carrito = [//Arreglo con objetos
    {nombre: "Monitor 20 pulgadas",precio: 500},
    {nombre: "Television 50 pulgadas",precio: 700},
    {nombre: "Tablet",precio: 300},
    {nombre: "Audifonos",precio: 200},
    {nombre: "Teclado",precio: 50},
    {nombre: "Celular",precio: 500},
    {nombre: "Bocinas",precio: 300},
    {nombre: "Laptop",precio: 800},
]

//forEach
meses.forEach(function(mes){
    console.log(mes)
    //Estructuras de control
    if(mes == 'Marzo'){
        console.log('Marzo si existe')
    }
})

//includes (No funciona con arreglo de objetos)
let resultado = meses.includes('Marzo')//revisa si hay un valor
console.log(resultado)
//responde true or false

//some ideal para arreglo de objetos
resultado2 = carrito.some(function(producto){//Busca para devolver true o false
    return producto.nombre === "Celular"
})
console.log(resultado2)

//Reduce
resultado3 = carrito.reduce(function(total, producto){//La funcion suma todos los productos
    return total + producto.precio// se guarda en total
}, 0)//La suma inicia con un 0
console.log(resultado3)

//filter
filtro = carrito.filter(function(producto){//Con la condicion devuelve lo que queramos
    //return producto.precio > 400
    //return producto.nombre === 'Celular'
    return producto.nombre !== 'Celular'
})
console.table(filtro)