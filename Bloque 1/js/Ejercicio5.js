function InicialesNombre() {
    let nombre_completo = prompt("Ingrese su nombre completo:");
    let iniciales = "";

    if (nombre_completo) {
        let nombre_limpio = nombre_completo.trim();

        if (nombre_limpio.length > 0) {
            let primera_letra_encontrada = false;

            for (let i = 0; i < nombre_limpio.length; i++) {
                let caracter_actual = nombre_limpio[i];

                if (i === 0 || nombre_limpio[i - 1] === ' ') {
                    if (caracter_actual !== ' ') { 

                        iniciales += caracter_actual.toUpperCase() + ".";
                    }
                }
            }
        }

        alert(`Nombre completo: ${nombre_completo} Iniciales: ${iniciales.slice(0, -1)}`); 
        
    } else {
        alert("Entrada no válida.");
    }
}

InicialesNombre();