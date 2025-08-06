//Como unir dos objetos sin modificar
const producto = {
    nombreProducto : "Monitor 20 pulgadas",
    precio:300,
    disponible:true
}

const medidas = {
    peso: '1kg',
    medida: '1m'
}
//rest operator          objeto1        objeto2     //Los tres puntos significa copiar
const nuevoProducto = {...producto, ...medidas}//se agregan las medidas y producto en uno mismo

console.log(producto);
console.log(nuevoProducto)// ya se mostraran las propiedades de ambos

