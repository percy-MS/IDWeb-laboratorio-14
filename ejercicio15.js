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

console.log("=== EJERCICIO 15: POLIMORFISMO ===");

const usuarios = [
    new Cliente("Juan Perez", "juan@email.com", 4),
    new Administrador("Carlos Admin", "carlos@email.com", ["crear", "editar", "eliminar"]),
    new Cliente("Maria Lopez", "maria@email.com", 5),
    new Administrador("Ana Admin", "ana@email.com", ["crear", "editar"]),
    new Cliente("Pedro Garcia", "pedro@email.com", 2)
];

console.log("\nListado de Usuarios:\n");
usuarios.forEach((usuario, index) => {
    console.log(`${index + 1}. ${usuario.mostrarInfo()}`);
});