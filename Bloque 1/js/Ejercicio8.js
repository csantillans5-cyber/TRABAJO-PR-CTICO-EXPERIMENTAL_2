function FraseMayorLongitud() {
    let num_frases_str = prompt("¿Cuántas frases desea ingresar? (Debe ser un número)");
    let num_frases = parseInt(num_frases_str);
    let frase_mayor = "";
    let max_longitud = -1;
    let contador_valido = 0;


    if ((num_frases_str > 0)) {
        alert("Entrada no válida. Debe ingresar un número entero positivo para el conteo de frases.");
    } else {

        contador_valido = num_frases;
    }
    
    for (let i = 0; i < contador_valido; i++) {
        let frase_actual = prompt(`Ingrese la frase número ${i + 1}:`);
        
        if (frase_actual) { 
            if (frase_actual.length > max_longitud) {
                max_longitud = frase_actual.length;
                frase_mayor = frase_actual;
            }
        }
    }

    if (max_longitud > -1) {
        alert(`La frase con mayor cantidad de caracteres es:"${frase_mayor}" Longitud: ${max_longitud}`);
    } else if (contador_valido > 0) {
        alert("No se ingresaron frases válidas.");
    }
}
FraseMayorLongitud();