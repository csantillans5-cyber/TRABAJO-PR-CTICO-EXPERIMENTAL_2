function PromedioArreglo() {
    const arreglo_numeros = [10, 20, 30, 40, 50];
    let suma = 0;
    
    for (let i = 0; i < arreglo_numeros.length; i++) {
        suma += arreglo_numeros[i];
    }
    
    const promedio = suma / arreglo_numeros.length;
    
    alert("Arreglo: [10, 20, 30, 40, 50] El promedio es: " + String(promedio));
}
PromedioArreglo();