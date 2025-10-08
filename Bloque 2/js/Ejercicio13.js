function NumerosPerfectosEnArreglo() {
    const arreglo_numeros = [6, 28, 10, 1];
    let perfectos = [];

    for (let i = 0; i < arreglo_numeros.length; i++) {
        let num = arreglo_numeros[i];
        
        if (num <= 1) continue; 
        
        let suma_divisores_propios = 0;
        
        for (let c = 1; c < num; c++) { 
            if (num % c === 0) {
                suma_divisores_propios += c;
            }
        }

        if (suma_divisores_propios === num) {
            perfectos.push(num);
        }
    }

    let perfectos_str = "";
    for (let k = 0; k < perfectos.length; k++) {
        perfectos_str += perfectos[k];
        if (k < perfectos.length - 1) {
            perfectos_str += ", ";
        }
    }
    
    let resultado = perfectos.length > 0 
        ? "Números perfectos encontrados: " + perfectos_str 
        : "No se encontraron números perfectos.";
        
    alert(resultado);
}
NumerosPerfectosEnArreglo();