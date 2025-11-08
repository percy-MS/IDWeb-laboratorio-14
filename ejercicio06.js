console.log("=== EJERCICIO 6: POTENCIAS Y RAÍCES ===");

const numero = parseFloat(prompt("Ingresa un número:"));

if (isNaN(numero)) {
    console.log("Error: debes ingresar un número válido");
} else {
    const cuadrado = Math.pow(numero, 2);
    const cubo = Math.pow(numero, 3);
    const raizCuadrada = Math.sqrt(numero);

    console.log(`Número: ${numero}`);
    console.log(`Cuadrado: ${cuadrado}`);
    console.log(`Cubo: ${cubo}`);
    console.log(`Raíz cuadrada: ${raizCuadrada}`);
}