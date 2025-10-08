function PalabraPalindroma_Manual() {
    let palabra = prompt("Ingrese una palabra para verificar si es palíndroma:");
    
    if (palabra) {
        let palabra_limpia = "";
        
        for (let i = 0; i < palabra.length; i++) {
            let caracter = palabra[i].toLowerCase();

            if (caracter !== ' ') {
                palabra_limpia += caracter;
            }
        }
        
        let palabra_invertida = "";
        for (let i = palabra_limpia.length - 1; i >= 0; i--) {
            palabra_invertida += palabra_limpia[i];
        }

        let es_palindroma = (palabra_limpia === palabra_invertida);
        
        let resultado = es_palindroma ? "¡SÍ es palíndroma! 🥳" : "NO es palíndroma. 😔";

        alert(`Palabra ingresada: "${palabra}" Resultado: ${resultado}`);
    } else {
        alert("Entrada no válida.");
    }
}
// PalabraPalindroma_Manual();