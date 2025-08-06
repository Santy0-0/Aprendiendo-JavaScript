/* Asinc/await */

function descargarNuevosClientes(){//Ejemplo de simulacion de tiempos de espera conc promise
    return new Promise( resolve => {
        console.log('Descargando.....espere....')

        setTimeout(() => {//Aca sucede la espera
            resolve('Clientes descargados')
        },5000)
    })
}
function descargarNuevosPedidos(){//Ejemplo de simulacion de tiempos de espera conc promise
    return new Promise( resolve => {
        console.log('Descargando.....espere....')

        setTimeout(() => {//Aca sucede la espera
            resolve('Pedidos descargados')
        },3000)
    })
}

async function app() {
    try {/* 
        const clientes = await descargarNuevosClientes()//await va antes del promise para que funcione correctamente
        console.log(clientes)
        const pedidos = await descargarNuevosPedidos()//await va antes del promise para que funcione correctamente
        console.log(pedidos) *///Poco eficiente para mas de una cosa en espera ya que se ejecutan uno a la vez

        const descargas = await Promise.all([descargarNuevosClientes(),descargarNuevosPedidos()])//Se guardan dos valores al mismo tiempo
        //Debido a que se guardan en un arreglo hay que imprimirlos como arreglo
        console.log(descargas[0])
        console.log(descargas[1])
    } catch (error) {
        console.log(error)
    }
}


app()

console.log('Este codigo no se bloquea')//el ultimo en imprimirse es el contenido dentro de espera osea el timeout