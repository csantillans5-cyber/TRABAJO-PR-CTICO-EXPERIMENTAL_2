function ContarImparesArreglo_Restringido() {
    const arreglo_numeros = [1, 2, 3, 4, 5, 6, 7];
    let contador_impares = 0;
    
    for (let i = 0; i < arreglo_numeros.length; i++) {
        if (arreglo_numeros[i] % 2 !== 0) { 
            contador_impares++;
        }
    }
    
    alert("Arreglo: [1, 2, 3, 4, 5, 6, 7]\ Cantidad de números impares: " + contador_impares);
}
ContarImparesArreglo_Restringido();