function InvertirTexto() {
    let texto = prompt("Ingrese un texto para invertir:");
    let texto_invertido = "";

    if (texto) {
    
        const longitud = texto.length; 
        for (let i = longitud - 1; i >= 0; i--) {
            texto_invertido += texto[i];
        }
        
        alert(`Texto original: "${texto}"\nTexto invertido: "${texto_invertido}"`);
    } else {
        alert("No se ingresó ningún texto.");
    }
}

InvertirTexto();