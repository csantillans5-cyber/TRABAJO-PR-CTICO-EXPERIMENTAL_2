function ReemplazoCaracteres_SinCharAt() {
    let texto = prompt("Ingrese una frase:");
    let buscar = prompt("Ingrese el carácter que desea reemplazar:");
    let reemplazar = prompt("Ingrese el carácter nuevo:");
    let nuevo_texto = "";
    
    if (texto && buscar && reemplazar) {
        
        let caracter_buscar = buscar[0];
        let caracter_reemplazar = reemplazar[0];
        
        for (let i = 0; i < texto.length; i++) {
            
            
            if (texto[i] === caracter_buscar) {
                
                nuevo_texto += caracter_reemplazar;
            } else {
        
                nuevo_texto += texto[i];
            }
        }
        
        alert(`Texto original: "${texto}" Carácter a buscar: '${caracter_buscar}' Texto modificado: "${nuevo_texto}"`);
    } else {
        alert("Entrada no válida.");
    }
}
ReemplazoCaracteres();