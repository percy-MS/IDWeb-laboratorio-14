class Producto {
    #nombre;
    #precio;
    #stock;

    constructor(nombre, precio, stock) {
        this.#nombre = nombre;
        this.#precio = precio;
        this.#stock = stock;
    }

    get nombre() { return this.#nombre;}

    set nombre(valor) { this.#nombre = valor;}

    get precio() { return this.#precio;}

    set precio(valor) {
        if (valor > 0) {
            this.#precio = valor;
        } else {
            console.log("Error: el precio debe ser mayor a 0");
        }
    }

    get stock() { return this.#stock; }

    set stock(valor) {
        if (valor > 0) {
            this.#stock = valor;
        } else {
            console.log("Error: el stock debe ser mayor a 0");
        }
    }

    vender(cantidad) {
        if (cantidad > this.#stock) {
            console.log(`Error: no hay suficientes unidades. Stock disponible: ${this.#stock}`);
        } else if (cantidad > 0) {
            this.#stock -= cantidad;
            console.log(`✓ Se vendieron ${cantidad} unidades de ${this.#nombre}`);
        } else {
            console.log("Error: la cantidad debe ser mayor a 0");
        }
    }

    mostrarInfo() {
        console.log(`Producto: ${this.#nombre}, Precio: $${this.#precio}, Stock: ${this.#stock}`);
    }
}

console.log("=== EJERCICIO 11: CONTROL DE INVENTARIO ===");

const producto1 = new Producto("Laptop", 800, 10);

producto1.mostrarInfo();

producto1.vender(3);
producto1.mostrarInfo();

producto1.vender(8);
producto1.mostrarInfo();

producto1.vender(5);

producto1.precio = 750;
console.log(`Precio actualizado: $${producto1.precio}`);

producto1.precio = -100;