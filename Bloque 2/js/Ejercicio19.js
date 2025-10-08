function MayoresDeEdadArreglo() {
    const arreglo_edades = [15, 20, 18, 12, 35, 17];
    const mayoria_edad = 18;
    let contador_mayores = 0;
    
    for (let i = 0; i < arreglo_edades.length; i++) {
        if (arreglo_edades[i] >= mayoria_edad) { 
            contador_mayores++;
        }
    }
    
    alert("Arreglo de edades: [15, 20, 18, 12, 35, 17] Personas mayores o iguales a " + mayoria_edad + " años: " + contador_mayores);
}
MayoresDeEdadArreglo();