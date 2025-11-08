class Usuario {
    constructor(nombre, email) {
        this.nombre = nombre;
        this.email = email;
    }

    mostrarInfo() {
        return `Nombre: ${this.nombre}, Email: ${this.email}`;
    }
}

class Cliente extends Usuario {
    constructor(nombre, email, nivelFidelidad) {
        super(nombre, email);
        this.nivelFidelidad = nivelFidelidad;
    }

    mostrarInfo() {
        return `${super.mostrarInfo()}, Nivel de Fidelidad: ${this.nivelFidelidad}/5`;
    }
}

class Administrador extends Usuario {
    constructor(nombre, email, permisos) {
        super(nombre, email);
        this.permisos = permisos;
    }

    mostrarInfo() {
        return `${super.mostrarInfo()}, Permisos: ${this.permisos.join(", ")}`;
    }
}

console.log("=== EJERCICIO 14: HERENCIA - USUARIO ===");

const cliente1 = new Cliente("Juan Perez", "juan@email.com", 4);
console.log(cliente1.mostrarInfo());

const cliente2 = new Cliente("Maria Lopez", "maria@email.com", 5);
console.log(cliente2.mostrarInfo());

const admin1 = new Administrador("Carlos Admin", "carlos@email.com", ["crear", "editar", "eliminar"]);
console.log(admin1.mostrarInfo());

const admin2 = new Administrador("Ana Admin", "ana@email.com", ["crear", "editar"]);
console.log(admin2.mostrarInfo());