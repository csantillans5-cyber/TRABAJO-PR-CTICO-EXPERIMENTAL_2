function ContarCaracteres() {
    let palabra = "";
    let n_caracteres = 0;

    //Pedir al usuario que ingrese una palabra o frase
    palabra = prompt("ingresa una palabra o una frase:");

    //Validar si la entrada no es nula ni está vacía
    if (palabra !== null && palabra !== "") {
        n_caracteres = palabra.length;

        //Mostrar el resultado
        alert(`La palabra o frase ingresada fue: "${palabra}"\n`);
        alert(`El número total de caracteres es: ${n_caracteres}`);
    } else {
        alert("No ingresaste una palabra válida. Inténtalo de nuevo.");
    }
}

ContarCaracteres();