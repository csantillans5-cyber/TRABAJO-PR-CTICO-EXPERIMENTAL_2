function ConcatenarPalabrasArreglo() {
    const arreglo_palabras = ["Hola", "este", "es", "un", "ejemplo"];
    let frase_completa = "";
    
    for (let i = 0; i < arreglo_palabras.length; i++) {
        frase_completa += arreglo_palabras[i];
        if (i < arreglo_palabras.length - 1) {
            frase_completa += " ";
        }
    }
    
    alert("Arreglo de palabras: [Hola, este, es, un, ejemplo] Frase resultante: " + frase_completa + "");
}
ConcatenarPalabrasArreglo();