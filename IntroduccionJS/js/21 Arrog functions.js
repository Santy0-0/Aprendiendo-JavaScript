/* Arrog functions */

const suma = (n1, n2) => {
    console.log(n1 + n2)
}
const suma1 = (n1, n2) => console.log(n1 + n2)//Es lo mismo
suma(1,2)

const aprendiendo = tecnologia => console.log(`Aprendiendo ${tecnologia}`)
aprendiendo('javascript')


const meses = ['Enero','Febrero','Marzo','Abril','Mayo']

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

meses.forEach( mes =>{
    console.log(mes)
    //Estructuras de control
    if(mes == 'Marzo'){
        console.log('Marzo si existe')
    }
})

// some: verifica si al menos un producto en el carrito se llama "Celular"
resultado2 = carrito.some(producto => producto.nombre === "Celular")
console.log(resultado2)

// reduce: suma todos los precios del carrito
resultado3 = carrito.reduce((total, producto) => total + producto.precio, 0)
console.log(resultado3)

// filter: devuelve los productos con precio mayor a 400
filtro1 = carrito.filter(producto => producto.precio > 400)
console.table(filtro1)

// filter: devuelve solo los productos cuyo nombre es "Celular"
filtro2 = carrito.filter(producto => producto.nombre=== 'Celular')
console.table(filtro2)

// filter: devuelve todos los productos excepto el que se llama "Celular"
filtro = carrito.filter(producto => producto.nombre !== 'Celular')
console.table(filtro)