function ContarAparicionesLetra() {
    let texto = prompt("Ingrese una palabra o frase:");
    let letra = prompt("Ingrese la letra que desea contar:").toLowerCase();
    let contador = 0;

    if (texto && letra) {
        // Aseguramos que solo tomamos el primer carácter y que todo el texto está en minúsculas
        texto = texto.toLowerCase();
        letra = letra.charAt(0); 

        // Iterar sobre cada carácter del texto
        for (let i = 0; i < texto.length; i++) {
            if (texto[i] === letra) {
                contador++;
            }
        }
        alert(`La letra '${letra}' aparece ${contador} veces en el texto.`);
    } else {
        alert("Entrada no válida.");
    }
}
ContarAparicionesLetra();