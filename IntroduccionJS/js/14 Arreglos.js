/* Arreglos */

const numeros = [10,20,30,40,50]

console.log(numeros)

//De esta manera se muestran en formato de tabla los arreglos
console.table(numeros)

//Crear un objeto de arreglo
const meses = new Array('Enero','Febrero','Marzo','Abril','Mayo')//Esto es un constructor

const meses1 =['Enero','Febrero','Marzo','Abril','Mayo']

//Se pueden convinar todo tipo de datos
const datosArreglo = ["hola",10,true,'si',null,{nombre: 'juan',trabajo: "programador"},[1,2,3,4,5]]

console.table(datosArreglo)
console.log(meses)


//Acceder a los nombres de un arreglo
console.log(numeros[4]);//numero 50

//Conocer la extension de un arreglo
console.log(meses.length)

//Como recorrer arreglos
numeros.forEach(function(num){
    console.log(num)
})

//Formas de editar arreglos (No se recomienda editar arreglos)
numeros[5]=60//Posicion siguiente y valor a asignar
numeros[3]=60//Edita el ya existente

numeros.push(70)//Identifica el ultimo valor del arreglo y agrega el nuevo al final
numeros.unshift(-10,-20,-30)//Los agrega al inicio
console.table(numeros)

//Elimina elementos
//meses.pop()//ultimo
//meses.shift()//primero
meses.splice(2,1)//Recorre los elementos que son dos y elimina 1 valor

console.table(meses)

//Rest operator o spread operator(Copiar un arreglo para que sea diferente)

const nuevoArreglo = [...meses,'Junio']//Equivale a un push
const nuevoArreglo2 = ['junio',...meses]//Equivale a unshift
console.table(nuevoArreglo)

