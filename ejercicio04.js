function numeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log("=== EJERCICIO 4: NÚMERO ALEATORIO EN UN RANGO ===");
console.log(numeroAleatorio(1, 10));
console.log(numeroAleatorio(50, 100));
console.log(numeroAleatorio(1, 6));