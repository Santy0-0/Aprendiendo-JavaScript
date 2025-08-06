/* Foor loops */

for(let i=0; i<10; i++){
    console.log(`numero ${i}`)
}

for(let j=1; j<100; j++){
    if(j%2==0){
        console.log(`El numero ${j} es par`)
    }else{
        console.log(`El numero ${j} es impar`)
    }
}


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

for(let k=0; k<carrito.length; k++){
    console.log(carrito[k].nombre)
}


let l=0

while(l<100){
    if(l%2==0){
        console.log(`El numero ${l} es par`)
    }else{
        console.log(`El numero ${l} es impar`)
    }
    l++
}

let m=100

do{
    console.log('El dowhile siempre se ejecuta por lo menos una vez')
}while(m<10)