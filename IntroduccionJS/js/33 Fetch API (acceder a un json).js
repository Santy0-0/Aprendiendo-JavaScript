async function obtenerEmpleadosJSON(){

    const archivo='js/empleados.json'
    
    /* fetch(archivo)//////////////////////////////////////////////////Todo esto esta hecho con promise
        .then(resultado => resultado.json())//Se accede al archivo
        .then(datos => {//Se pueden usar los datos del archivo
            
            //console.log(datos)

            const {empleados} = datos
            //console.log(empleados)

            empleados.forEach(trabajador => {//Asi podemos imprimir todos los datos del arreglo
                console.log(trabajador)
                console.log(trabajador.id)
                console.log(trabajador.nombre)
                console.log(trabajador.puesto)

                document.querySelector('.contenido').textContent += trabajador.nombre

            });


        }) */

    const resultado = await fetch(archivo)
    const datos = await resultado.json()//Convierte el archivo en un obejeto
    console.log(datos)//tenemos acceso a todo el objeto
    
}

obtenerEmpleadosJSON()