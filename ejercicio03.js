console.log("=== EJERCICIO 3: REDONDEO DE PRECIOS ===");

// Pedir número al usuario
const entrada = prompt("Ingresa un precio decimal (ej: 12.49):");
const precio = parseFloat(entrada);

// Validar que sea un número válido
if (isNaN(precio)) {
    console.log("Error: debes ingresar un número válido");
} else {
    console.log(`\nPrecio ingresado: ${precio}`);
    console.log(`Redondeo hacia abajo (floor): ${Math.floor(precio)}`);
    console.log(`Redondeo hacia arriba (ceil): ${Math.ceil(precio)}`);
    console.log(`Redondeo normal (round): ${Math.round(precio)}`);
}