function InvertirDigitosEnArreglo() {
    const arreglo_numeros = [123, 45, 908, 10];
    let arreglo_invertido = [];

    for (let i = 0; i < arreglo_numeros.length; i++) {
        let num = arreglo_numeros[i];
        let temp = num;
        let num_invertido = 0;
        
        while (temp > 0) {
            let digito = temp % 10;
            num_invertido = (num_invertido * 10) + digito;

            temp = Math.floor(temp / 10); 
        }
        
        arreglo_invertido.push(num_invertido);
    }
    
    let invertido_str = "[";
    for (let c = 0; c < arreglo_invertido.length; c++) {
        invertido_str += arreglo_invertido[c];
        if (k < arreglo_invertido.length - 1) {
            invertido_str += ", ";
        }
    }
    invertido_str += "]";
    
    alert("Arreglo original: [123, 45, 908, 10]  Arreglo con dígitos invertidos: " + invertido_str);
}
InvertirDigitosEnArreglo();