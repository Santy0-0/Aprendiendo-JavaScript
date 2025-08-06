/* Revision de usuario autenticado */

//Se crea una funcion de forma diferente
const usuarioAutenticado = new Promise((resolve, reject) => {//Parentesis en el cual siempre son resolve y reject
    const autenticado = false

    if (autenticado) {
        resolve('el usuario esta autenticado')//Se recibe este mensaje dentro de promise
    }else{
        reject('el usuaio no esta autenticado')
    }
})

usuarioAutenticado//De esta forma podemos ver el resultado
    .then(function(resultado){//.then ya que es dentro de la funcion usuarioAutenticado y una funcion con variable
        console.log(resultado)//se imprime el resultado guardado en promise
    }
)
.catch (error => console.log(error))//EN caso de error se cumple esta parte(Es lo mismo pero con formato de arrog function)


console.log(usuarioAutenticado)//llamamos a la funcion

/* En los promises existen 3 estados */
//Pending: Que aun no se ha completado el proceso
//Fulfield: Ya se cumplio
//Reject: Se ha rechazado o no se pudo completar