/* Classes */
class Producto {//Se crea la clase
    constructor(nombre, precio){//Constructor para la variables
        this.nombre=nombre
        this.precio=precio
    }
    formatearProducto(){//Se crea un metodo en la clase producto
        return `El producto ${this.nombre} tiene un precio de ${this.precio}`;
    }
}

const producto2 = new Producto('pantalla plana', 1500);//Instancias
const producto3 = new Producto('tableta oner', 1200);

//Herencia
class Libros extends Producto{//se heredan las propiedades de producto
    constructor(nombre, precio, isbn){
        super(nombre, precio);//Se heredan las propiedades de extends
        this.isbn=isbn;//Se agrega la extra
    }
    formatearProducto(){//Tambien se hereda el metodo con super
        return `${super.formatearProducto()} y un ISBN de ${this.isbn}`;//Se hereda el texto con super
    }
}

const libro = new Libros('Metamorfosis', 190, '134124123412439854');


console.log(producto2)
console.log(producto3.formatearProducto())
console.log(libro.formatearProducto())