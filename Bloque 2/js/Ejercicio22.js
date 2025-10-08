function CuboElementosArreglo() {
    const arreglo_numeros = [2, 3, 4, 5];
    let arreglo_cubo = [];
    
    for (let i = 0; i < arreglo_numeros.length; i++) {
        let num = arreglo_numeros[i];
        arreglo_cubo.push(num * num * num); 
    }
    
    let cubo_str = "[";
    for (let c = 0; c < arreglo_cubo.length; c++) {
        cubo_str += arreglo_cubo[c];
        if (c < arreglo_cubo.length - 1) {
            cubo_str += ", ";
        }
    }
    cubo_str += "]";
    
    alert("Arreglo original: [2, 3, 4, 5] Arreglo al cubo: " + cubo_str);
}
CuboElementosArreglo();