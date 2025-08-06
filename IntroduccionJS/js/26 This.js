/* This */

//arrog function =>
    const reservacion0 ={
    nombre: 'Santiago',
    informacion:() =>{//This no funciona(undefined) con arrog function porque se va a la parte global que es windows.
        console.log(`Èl cliente: ${this.nombre} reservo y pagara un total de ${this.total}`);
    }
}


    const reservacion ={
    nombre: 'Santiago',
    apellido:'Dominguez',
    total:1500,
    pagadp:false,
    informacion: function(){
        console.log(`Èl cliente: ${this.nombre} reservo y pagara un total de ${this.total}`);
    }
}

const reservacion2 ={
    nombre: 'Jonotahan',
    apellido:'Dominguez',
    total:1500,
    pagadp:false,
    informacion: function(){
        console.log(`Èl cliente: ${this.nombre} reservo y pagara un total de ${reservacion2.total}`);
    }
}
reservacion.informacion()
reservacion2.informacion()
reservacion0.informacion()