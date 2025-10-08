function CopiarParesArreglo() {
    const arreglo_original = [1, 2, 5, 8, 11, 14, 20];
    let arreglo_pares = [];
    
    for (let i = 0; i < arreglo_original.length; i++) {
        if (arreglo_original[i] % 2 === 0) { 
            arreglo_pares.push(arreglo_original[i]);
        }
    }
    
    let pares_str = "[";
    for (let c = 0; c < arreglo_pares.length; c++) {
        pares_str += arreglo_pares[c];
        if (c < arreglo_pares.length - 1) {
            pares_str += ", ";
        }
    }
    pares_str += "]";

    alert("Arreglo original: [1, 2, 5, 8, 11, 14, 20] Números pares copiados: " + pares_str);
}
CopiarParesArreglo();