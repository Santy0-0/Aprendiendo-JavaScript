const metodoDePago = 'cheque'

switch(metodoDePago){
    case 'tarjeta':
        console.log('El pago se realizo con tarjeta correctamente');
        break;
    case 'cheque':
        console.log('Para realizar el pago se revisaran los fondos del cheque primero');
        break;
    default:
        console.log('Aun no ha pagado')
        break;
}

