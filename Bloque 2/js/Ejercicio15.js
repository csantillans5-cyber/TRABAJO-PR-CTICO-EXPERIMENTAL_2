function FactorialEnArreglo() {
    const arreglo_numeros = [3, 5, 0, 4];
    let resultado = "Factorial de cada número en [3, 5, 0, 4]:";

    for (let i = 0; i < arreglo_numeros.length; i++) {
        let num = arreglo_numeros[i];
        let factorial = 1;
        
        if (num < 0) {
            resultado += "-> " + num + ": Factorial no definido";
            continue;
        }

        for (let j = 2; j <= num; j++) {
            factorial *= j;
        }
        resultado += "-> " + num + "!: " + factorial;
    }
    alert(resultado);
}
FactorialEnArreglo();