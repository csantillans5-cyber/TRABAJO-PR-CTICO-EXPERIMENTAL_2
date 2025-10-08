function BuscarValorArreglo_Restringido() {
    const arreglo_datos = [40, "manzana", 15.5, true];
    const valor_buscado = prompt("Ingrese el valor que desea buscar:");
    let encontrado = false;
    let indice = -1;

    for (let i = 0; i < arreglo_datos.length; i++) {
        if (String(arreglo_datos[i]) === valor_buscado) { 
            encontrado = true;
            indice = i;
            break;
        }
    }
    
    if (encontrado) {
        alert("¡El valor '" + valor_buscado + "' fue encontrado en la posición (índice) " + indice + "!");
    } else {
        alert("El valor '" + valor_buscado + "' NO se encontró.");
    }
}
BuscarValorArreglo();