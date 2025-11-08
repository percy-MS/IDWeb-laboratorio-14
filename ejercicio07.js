function gradosARadianes(grados) {
    return grados * (Math.PI / 180);
}

function radianesAGrados(radianes) {
    return radianes * (180 / Math.PI);
}

console.log("=== EJERCICIO 7: CONVERSIÓN DE GRADOS A RADIANES ===");

const grados = parseFloat(prompt("Ingresa un ángulo en grados:"));

if (isNaN(grados)) {
    console.log("Error: debes ingresar un número válido");
} else {
    const radianes = gradosARadianes(grados);
    const seno = Math.sin(radianes);
    const coseno = Math.cos(radianes);

    console.log(`Grados: ${grados}°`);
    console.log(`Radianes: ${radianes}`);
    console.log(`Seno: ${seno}`);
    console.log(`Coseno: ${coseno}`);
}

console.log("\n=== CONVERSIÓN DE RADIANES A GRADOS ===");

const radianes2 = parseFloat(prompt("Ingresa un ángulo en radianes:"));

if (isNaN(radianes2)) {
    console.log("Error: debes ingresar un número válido");
} else {
    const gradosConvertidos = radianesAGrados(radianes2);

    console.log(`Radianes: ${radianes2}`);
    console.log(`Grados: ${gradosConvertidos}°`);
}