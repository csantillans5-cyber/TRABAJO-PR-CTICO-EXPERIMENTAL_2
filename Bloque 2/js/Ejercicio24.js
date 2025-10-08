function FactorialCadaNumero() {
    const arreglo_numeros = [4, 6, 1];
    let resultado = "Factorial de cada número en [4, 6, 1]:";

    for (let i = 0; i < arreglo_numeros.length; i++) {
        let num = arreglo_numeros[i];
        let factorial = 1;
        
        if (num < 0) {
            resultado += "-> " + num + ": Factorial no definido";
            continue;
        }

        for (let c = 2; c <= num; c++) {
            factorial *= c;
        }
        resultado += "-> " + num + "!: " + factorial;
    }
    alert(resultado);
}
FactorialCadaNumero();