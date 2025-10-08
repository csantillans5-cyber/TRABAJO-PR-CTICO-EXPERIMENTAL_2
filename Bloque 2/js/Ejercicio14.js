function NumerosPrimosEnArreglo() {
    const arreglo_numeros = [2, 7, 9, 13, 15];
    let primos = [];

    for (let i = 0; i < arreglo_numeros.length; i++) {
        let num = arreglo_numeros[i];
        
        if (num <= 1) continue;
        let es_primo = true;
        
        for (let c = 2; c <= num / 2; c++) {
            if (num % c === 0) {
                es_primo = false;
                break;
            }
        }

        if (es_primo) {
            primos.push(num);
        }
    }
    
    let primos_str = "";
    for (let k = 0; k < primos.length; k++) {
        primos_str += primos[k];
        if (k < primos.length - 1) {
            primos_str += ", ";
        }
    }
    
    let resultado = primos.length > 0 
        ? "Números primos encontrados: " + primos_str 
        : "No se encontraron números primos.";
        
    alert(resultado);
}
NumerosPrimosEnArreglo();