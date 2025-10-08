function DividirOracion() {
    let frase = prompt("Ingrese una oración o frase para dividirla en palabras:");
    let palabras = [];
    let palabra_actual = "";

    if (frase) {
        let frase_trim = "";
        
        let inicio = 0;
        let fin = frase.length - 1;
        while (inicio < frase.length && frase[inicio] === ' ') {
            inicio++;
        }
        while (fin >= 0 && frase[fin] === ' ') {
            fin--;
        }
        for(let c = inicio; c <= fin; c++){
            frase_trim += frase[c];
        }

        for (let i = 0; i < frase_trim.length; i++) {
            let caracter = frase_trim[i];
            
            if (caracter === ' ') { 
                if (palabra_actual.length > 0) {
                    palabras.push(palabra_actual);
                    palabra_actual = "";
            } else {
    
                palabra_actual += caracter;
            }
        }
    }   
        if (palabra_actual.length > 0) {
            palabras.push(palabra_actual);
        
        alert(`Frase original: "${frase}"Total de palabras: ${palabras.length} Palabras: [${palabras.join(', ')}]`);
    } else {
        alert("No se ingresó ninguna frase.");
    }
   }

}
DividirOracion();