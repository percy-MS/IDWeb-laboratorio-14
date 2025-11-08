function generarContraseña() {
    let contraseña = "";
    for (let i = 0; i < 6; i++) {
        const digito = Math.floor(Math.random() * 10);
        contraseña += digito;
    }
    return contraseña;
}

console.log("=== EJERCICIO 8: GENERAR CONTRASEÑAS NUMÉRICAS ===");

console.log(`Contraseña 1: ${generarContraseña()}`);
console.log(`Contraseña 2: ${generarContraseña()}`);
console.log(`Contraseña 3: ${generarContraseña()}`);
console.log(`Contraseña 4: ${generarContraseña()}`);
console.log(`Contraseña 5: ${generarContraseña()}`);