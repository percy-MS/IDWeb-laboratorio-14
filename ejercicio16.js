class Empleado {
    constructor(nombre, sueldoBase) {
        this.nombre = nombre;
        this.sueldoBase = sueldoBase;
    }

    calcularSueldo() {
        return this.sueldoBase;
    }
}

class Programador extends Empleado {
    constructor(nombre, sueldoBase, lenguaje) {
        super(nombre, sueldoBase);
        this.lenguaje = lenguaje;
    }

    calcularSueldo() {
        return this.sueldoBase * 1.10;
    }
}

class ProgramadorSenior extends Programador {
    constructor(nombre, sueldoBase, lenguaje) {
        super(nombre, sueldoBase, lenguaje);
    }

    calcularSueldo() {
        return this.sueldoBase * 1.25;
    }
}

console.log("=== EJERCICIO 16: HERENCIA MULTINIVEL ===");

const empleado1 = new Empleado("Luis Garcia", 2000);
console.log(`${empleado1.nombre} (Empleado) - Sueldo: $${empleado1.calcularSueldo()}`);

const programador1 = new Programador("Juan Perez", 2500, "JavaScript");
console.log(`${programador1.nombre} (Programador ${programador1.lenguaje}) - Sueldo:
     $${programador1.calcularSueldo()}`);

const programadorSenior1 = new ProgramadorSenior("Maria Lopez", 3000, "Python");
console.log(`${programadorSenior1.nombre} (Programador Senior ${programadorSenior1.lenguaje}) - Sueldo:
     $${programadorSenior1.calcularSueldo()}`);