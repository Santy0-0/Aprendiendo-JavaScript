//String o cadenas de texto

const producto1 = "Monitor de 20 pulgadas\""//String (Con la diagonal puede utilizar la diagonal invertida)
const producto2 = String("Monitor de 30 pulgadas")//String
const producto3 = new String( "Monitor de 40 pulgadas")//De esta forma se crea un objeto
const twit = "Estamos aprendiendno a programar con java script con el curso de desarrollo webS"

console.log(typeof producto1)//Con typeof se puede saber el tipo de variable que es
console.log(producto1.length)//despues del . osea length es un metodo para contar caracters
console.log(producto2)//console es una funcion
console.log(producto3)
//index (retorna posicion)
console.log(twit.indexOf("java script"))
console.log(producto2.indexOf("tablet"))// los numeros negativos significan que no encuetra nada
//include(retorna true o false)
console.log(twit.includes("java script"))
console.log(producto2.includes("tablet"))

