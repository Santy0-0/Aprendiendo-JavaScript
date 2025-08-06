//Funciones con parametros y argumentos

//Se inicializan con 0 en caso de que no pongan argumentos
function sumar(numero1 = 0, numero2 = 0){//numero1, 2 son parametros
    console.log(numero1 + numero2)
}

sumar(10, 10);//Argumentos o valores reales 
sumar(4, 5);
sumar(2);


const sumar2 = function(n1, n2){//Parametros
    console.log(n1+n2);
}

sumar2(5,10);//Argumentos