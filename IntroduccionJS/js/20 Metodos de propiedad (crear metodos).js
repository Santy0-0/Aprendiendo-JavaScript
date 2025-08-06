/* Metodos de propiedad */

//Metodo de propiedad
const reproductor = {
    reproducir : function(id){
        console.log(`Repreduciendo cancion con el ID: ${id}`)
    },
    pausa : function(){
        console.log(`Pausando...`)
    },
    creandoPlaylist : function(nombre){
        console.log(`Creando playlist ${nombre}`)
    },
    reproduciendoPlaylist : function(nombre){
        console.log(`Reproduciendo playlist ${nombre}`)
    }
}
reproductor.borrar = function(id) {
    console.log(`Borrando cancion con el ID: ${id}`)
}



console.log(reproductor)
reproductor.reproducir(1815)//Asi se puede llamar a una funcion con un valor
reproductor.pausa()
reproductor.borrar(34)
reproductor.creandoPlaylist('Piedra pesada')
reproductor.reproduciendoPlaylist('Piedra pesada')