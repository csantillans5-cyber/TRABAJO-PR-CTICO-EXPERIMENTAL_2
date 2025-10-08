function ContarAparicionesCaracter() {
    let texto = prompt("Ingrese una palabra o frase:");
    let caracter = prompt("Ingrese el carácter (letra, número, símbolo) que desea contar:");
    let contador = 0;

    if (texto && caracter) {
        let caracter_buscado = caracter[0];
        
        for (let i = 0; i < texto.length; i++) {
            if (texto[i] === caracter_buscado) {
                contador++;
            }
        }
        alert(`El carácter '${caracter_buscado}' aparece ${contador} veces en el texto.`);
    } else {
        alert("Entrada no válida.");
    }
}
ContarAparicionesCaracter();