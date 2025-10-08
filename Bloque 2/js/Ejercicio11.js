function DivisoresEnArreglo() {
    const arreglo_numeros = [12, 7, 20];
    let resultado = "Divisores de [12, 7, 20]:";

    for (let i = 0; i < arreglo_numeros.length; i++) {
        let num = arreglo_numeros[i];
        let divisores = [];
        
        for (let c = 1; c <= num; c++) {
            if (num % c === 0) {
                divisores.push(c);
            }
        }
        
        let divisores_str = "";
        for (let k = 0; k < divisores.length; k++) {
            divisores_str += divisores[k];
            if (k < divisores.length - 1) {
                divisores_str += ", ";
            }
        }
        resultado += "-> " + num + ": " + divisores_str;
    }
    alert(resultado);
}
DivisoresEnArreglo();