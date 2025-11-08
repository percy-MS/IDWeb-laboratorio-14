class Producto {
    #nombre;
    #precio;
    #stock;

    constructor(nombre, precio, stock) {
        this.#nombre = nombre;
        this.#precio = precio;
        this.#stock = stock;
    }

    get precio() {
        return `$${this.#precio.toFixed(2)}`;
    }

    set precio(valor) {
        const precioNumerico = Number(valor);
        if (precioNumerico > 0) {
            this.#precio = precioNumerico;
        } else {
            console.log("Error: el precio debe ser mayor a 0");
        }
    }
}

console.log("=== EJERCICIO 12: PRODUCTO CON FORMATO DE MONEDA ===");

const producto = new Producto("Laptop", 800.5, 10);

console.log(`Precio (getter): ${producto.precio}`);

producto.precio = 750;
console.log(`Precio actualizado (número): ${producto.precio}`);

producto.precio = "899.99";
console.log(`Precio actualizado (cadena): ${producto.precio}`); 