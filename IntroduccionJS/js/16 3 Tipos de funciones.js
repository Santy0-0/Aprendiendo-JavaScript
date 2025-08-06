//Funciones 3 formas

//Declaracion de funciones(crear funciones)
//Se puede mandar a llamar antes de ser creada
sumar();//Se llaman con su nombre y los parentesis 
function sumar(){//Palabra reservada function - nombre de la funcion a crear - parentesis - abrir corchetes
    console.log(10+10)//Todo lo que este dentro pertenece a la funcnion 
}


sumar();//Se llaman con su nombre y los parentesis 


//Expresion de la funcion
//No se puede llamar antes de ser creada
const sumar2 = function(){
    console.log(3+3)
}

sumar2();

//IIFE
(function(){//Sirve para que las variables creadas dentro no puedan ser llamadas desde otro archivo
    console.log('Esto es una funcion')
})()