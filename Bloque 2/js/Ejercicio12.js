function SumaDivisoresEnArreglo() {
    const arreglo_numeros = [6, 10, 15];
    let resultado = "Suma de divisores de [6, 10, 15]:";

    for (let i = 0; i < arreglo_numeros.length; i++) {
        let num = arreglo_numeros[i];
        let suma_divisores = 0;
        
        for (let c = 1; c <= num; c++) {
            if (num % c === 0) {
                suma_divisores += c;
            }
        }
        resultado += "-> " + num + ": Suma = " + suma_divisores;
    }
    alert(resultado);
}
SumaDivisoresEnArreglo();