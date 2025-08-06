
const puntaje=1000
/* 
= Uno asignacion
== Dos incluyendo que sean tipos de datos distintos
=== Tres comparacion exigente
*/
if(puntaje==1000){
    console.log("Si el puntaje es 1000")
}else{
    console.log("EL puntaje no es igual")
}

const efectivo=800
const carrito=600

if(efectivo>carrito){
    console.log("El usuario puede pagar")
}else{
    console.log("Fondos insuficientes")
}

const rol='EDITOR'

if(rol==='ADMINISTRADOR'){
    console.log('TIENES ACCESO A TODO EL SISTEMA')
}else if(rol==='EDITOR'){
    console.log('TIENES ACCESO PERO NO PUEDES HACER MUCHO')
}else{
    console.log('NO TIENES ACCESO')
}

