/* Notificaciones */

const boton = document.querySelector('#boton')//Seleccionamos el id del boton

boton.addEventListener('click', () =>{//sintaxis para evaluar una solicitud
    console.log('haz hecho click en el boton')
    Notification.requestPermission( resultado => console.log(`El resultado es ${resultado}`))//Me informa el permiso de notificaciones
})

if(Notification.permission =='granted'){//sintaxis para mostrar una notificacion
    new Notification('Esta es una notificacion',{
        icon: 'img/1.png',
        body: 'los mejores cursos'
    }) 
}