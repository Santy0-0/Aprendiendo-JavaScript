// Programación Orientada a Objetos (POO) en JavaScript usando funciones constructoras

// 1 CREAMOS OBJETO/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Función constructora para crear objetos del tipo Producto
function Producto(nombre, precio, disponible){
    // Al usar "this", estamos asignando propiedades al nuevo objeto que se crea con "new"
    this.nombre = nombre;
    this.precio = precio;
    this.disponible = disponible;
}

// Otra función constructora, ahora para crear objetos del tipo Cliente
function Cliente(nombre, apellido){
    this.nombre = nombre;
    this.apellido = apellido;
}



//2. INSTANCIA PARA AGREGAR PROPIEDAD AL OBJETO///////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Creamos instancias (objetos concretos) usando las funciones constructoras con "new"
const producto2 = new Producto('pantalla plana', 1500, true);
const producto3 = new Producto('tableta oner', 1200, false);

const cliente = new Cliente('Santiago', 'Dominguze');

// 🚫 Forma poco profesional o ineficiente:
// Aquí definimos una función por fuera que recibe un producto como argumento.
// Esto funciona, pero no es escalable ni reutilizable como método de objeto.
/*
function formatearProducto(producto){
    return `El producto ${producto.nombre} tiene un precio de ${producto.precio}`;
}
*/



//3. CREAMOS UN PROTOTIPO PARA CAMBIAR LA FORMA DEL TEXTO /////////////////////////////////////////////////////////////////////////////////////////////////////
// ✅ Mejor forma: Usar prototype para asociar métodos al tipo de objeto.
// Esto permite que todas las instancias de Producto tengan acceso a este método **sin duplicar código**
Producto.prototype.formatearProducto = function(){
    // "this" aquí hace referencia al objeto específico que llama al método
    return `El producto ${this.nombre} tiene un precio de ${this.precio}`;
};

// Hacemos lo mismo con Cliente: le agregamos un método usando prototype
Cliente.prototype.formatearCliente = function(){
    return `El cliente es ${this.nombre} ${this.apellido}`;
};

// --- Impresión en consola para ver los objetos y resultados de los métodos ---

console.log(producto2); // Muestra el objeto completo producto2
console.log(producto3); // Muestra el objeto completo producto3
console.log(cliente);   // Muestra el objeto completo cliente

// Este método ya no lo usamos porque es una forma menos "orientada a objetos"
// console.log(formatearProducto(producto2));


//LLAMAMOS EN LA CONSOLA EL OBJETO CLIENTE CON EL FORMATO DEL PROTOTIPO///////////////////////////////////////////////////////////////////////////////////////
// Usamos ahora los métodos definidos con prototype
console.log(producto2.formatearProducto()); // → "El producto pantalla plana tiene un precio de 1500"
console.log(cliente.formatearCliente());    // → "El cliente es Santiago Dominguze"

