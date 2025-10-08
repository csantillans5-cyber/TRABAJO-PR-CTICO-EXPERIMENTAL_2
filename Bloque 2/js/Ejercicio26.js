function SumarDosArreglos() {
    const arreglo1 = [10, 20, 30, 40];
    const arreglo2 = [1, 2, 3, 4];
    let arreglo_suma = [];
    
    const longitud = arreglo1.length;

    for (let i = 0; i < longitud; i++) {
        arreglo_suma.push(arreglo1[i] + arreglo2[i]);
    }
    
    let suma_str = "[";
    for (let c = 0; c < arreglo_suma.length; c++) {
        suma_str += arreglo_suma[c];
        if (c < arreglo_suma.length - 1) {
            suma_str += ", ";
        }
    }
    suma_str += "]";
    
    alert("Arreglo 1: [10, 20, 30, 40] Arreglo 2: [1, 2, 3, 4] Arreglo Suma: " + suma_str);
}
SumarDosArreglos();