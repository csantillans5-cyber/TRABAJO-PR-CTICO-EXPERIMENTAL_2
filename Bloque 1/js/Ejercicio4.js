function CompararLongitudes() {
    let cadena1 = prompt("Ingrese la primera cadena:");
    let cadena2 = prompt("Ingrese la segunda cadena:");
    
    if (cadena1 !== null && cadena2 !== null) {
        let long1 = cadena1.length;
        let long2 = cadena2.length;

        if (long1 > long2) {
            alert(`"${cadena1}" es más larga.`);
        } else if (long2 > long1) {
            alert(`"${cadena2}" es más larga.`);
        } else {
            alert(`Ambas cadenas tienen la misma longitud: ${long1} caracteres.`);
        }
    } else {
        alert("Entrada no válida.");
    }
}
CompararLongitudes();