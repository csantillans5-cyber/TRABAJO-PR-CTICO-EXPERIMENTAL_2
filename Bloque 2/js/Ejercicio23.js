function TablaMultiplicarArreglo() {
    const arreglo_numeros = [5, 8];
    let resultado = "Tablas de multiplicar:";

    for (let i = 0; i < arreglo_numeros.length; i++) {
        let num = arreglo_numeros[i];
        resultado += "Tabla del " + num ;
        for (let c = 1; c <= 10; c++) {
            resultado += num + " x " + c + " = " + (num * c) ;
        }
    }
    alert(resultado);
}
TablaMultiplicarArreglo();