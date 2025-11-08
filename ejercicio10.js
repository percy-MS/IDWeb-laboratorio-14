const calificaciones = [15,12,15,13,16,17,13,20,9,4];

console.log(`Calificaciones originales: ${calificaciones}`);

// Encontrar el máximo usando el operador de propagación
const maximo = Math.max(...calificaciones);
console.log(`Calificación máxima: ${maximo}`);

// Normalizar cada calificación dividiéndola entre el máximo
const calificacionesNormalizadas = calificaciones.map(nota => (nota / maximo).toFixed(2));

console.log(`\nCalificaciones normalizadas (0-1):`);
calificaciones.forEach((nota, index) => {
    console.log(`${nota} → ${calificacionesNormalizadas[index]}`);
});