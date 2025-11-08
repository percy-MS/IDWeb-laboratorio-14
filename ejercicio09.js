console.log("=== EJERCICIO 9: DISTANCIA ENTRE DOS PUNTOS ===");

const x1 = parseFloat(prompt("Ingresa x1:"));
const y1 = parseFloat(prompt("Ingresa y1:"));
const x2 = parseFloat(prompt("Ingresa x2:"));
const y2 = parseFloat(prompt("Ingresa y2:"));

if (isNaN(x1) || isNaN(y1) || isNaN(x2) || isNaN(y2)) {
    console.log("Error: debes ingresar números válidos");
} else {
    // Distancia entre dos puntos: √((x2-x1)² + (y2-y1)²)
    const distanciaEntreP = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));

    // Distancia del punto 1 al origen (0, 0)
    const distanciaP1Origen = Math.sqrt(Math.pow(x1, 2) + Math.pow(y1, 2));

    // Distancia del punto 2 al origen (0, 0)
    const distanciaP2Origen = Math.sqrt(Math.pow(x2, 2) + Math.pow(y2, 2));

    // Suma de distancias al origen
    const sumaDistancias = distanciaP1Origen + distanciaP2Origen;

    console.log(`Punto 1: (${x1}, ${y1})`);
    console.log(`Punto 2: (${x2}, ${y2})`);
    console.log(`\nDistancia entre los puntos: ${distanciaEntreP.toFixed(2)}`);
    console.log(`Distancia del punto 1 al origen: ${distanciaP1Origen.toFixed(2)}`);
    console.log(`Distancia del punto 2 al origen: ${distanciaP2Origen.toFixed(2)}`);
    console.log(`Suma de distancias al origen: ${sumaDistancias.toFixed(2)}`);
}