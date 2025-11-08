class Figura {
    constructor(nombre) {
        this.nombre = nombre;
    }

    area() {
        return 0;
    }

    perimetro() {
        return 0;
    }
}

class Cuadrado extends Figura {
    constructor(lado) {
        super("Cuadrado");
        this.lado = lado;
    }

    area() {
        return this.lado * this.lado;
    }

    perimetro() {
        return this.lado * 4;
    }
}

class Triangulo extends Figura {
    constructor(lado1, lado2, lado3) {
        super("Triangulo");
        this.lado1 = lado1;
        this.lado2 = lado2;
        this.lado3 = lado3;
    }

    area() {
        const s = (this.lado1 + this.lado2 + this.lado3) / 2;
        return Math.sqrt(s * (s - this.lado1) * (s - this.lado2) * (s - this.lado3));
    }

    perimetro() {
        return this.lado1 + this.lado2 + this.lado3;
    }
}

console.log("=== EJERCICIO 13: HERENCIA - FIGURAS ===");

const cuadrado = new Cuadrado(5);
console.log(`${cuadrado.nombre} - Lado: ${cuadrado.lado}`);
console.log(`Área: ${cuadrado.area()}`);
console.log(`Perímetro: ${cuadrado.perimetro()}`);

console.log("");

const triangulo = new Triangulo(3, 4, 5);
console.log(`${triangulo.nombre} - Lados: ${triangulo.lado1}, ${triangulo.lado2}, ${triangulo.lado3}`);
console.log(`Área: ${triangulo.area().toFixed(2)}`);
console.log(`Perímetro: ${triangulo.perimetro()}`);