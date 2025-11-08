class Producto {
    constructor(nombre, precio, cantidad) {
        this.nombre = nombre;
        this.precio = precio;
        this.cantidad = cantidad;
    }

    obtenerSubtotal() {
        return this.precio * this.cantidad;
    }
}

class Carrito {
    constructor() {
        this.productos = [];
    }

    agregarProducto(producto) {
        this.productos.push(producto);
        console.log(`✓ ${producto.nombre} añadido al carrito`);
    }

    calcularTotal() {
        return this.productos.reduce((total, producto) => total + producto.obtenerSubtotal(), 0);
    }

    mostrarResumen() {
        console.log("\n=== RESUMEN DEL CARRITO ===");
        if (this.productos.length === 0) {
            console.log("El carrito está vacío");
            return;
        }

        this.productos.forEach((producto, index) => {
            console.log(`${index + 1}. ${producto.nombre} - $${producto.precio} x ${producto.cantidad} = $${producto.obtenerSubtotal()}`);
        });

        console.log(`\nTotal: $${this.calcularTotal().toFixed(2)}`);
    }
}

console.log("=== EJERCICIO 18: COMPOSICIÓN ===\n");

const carrito = new Carrito();

carrito.agregarProducto(new Producto("Laptop", 800, 1));
carrito.agregarProducto(new Producto("Mouse", 25, 2));
carrito.agregarProducto(new Producto("Teclado", 60, 1));
carrito.agregarProducto(new Producto("Monitor", 300, 1));

carrito.mostrarResumen();