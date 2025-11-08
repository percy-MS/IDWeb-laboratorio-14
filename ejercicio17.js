class Cuenta {
    #saldo = 0;

    constructor(titular, saldoInicial = 0) {
        this.titular = titular;
        this.#saldo = saldoInicial;
    }

    depositar(monto) {
        if (monto > 0) {
            this.#saldo += monto;
            console.log(`✓ Se depositaron $${monto}. Saldo actual: $${this.#saldo}`);
        } else {
            console.log("Error: el monto debe ser mayor a 0");
        }
    }

    retirar(monto) {
        if (monto > this.#saldo) {
            console.log(`Error: saldo insuficiente. Saldo disponible: $${this.#saldo}`);
        } else if (monto > 0) {
            this.#saldo -= monto;
            console.log(`✓ Se retiraron $${monto}. Saldo actual: $${this.#saldo}`);
        } else {
            console.log("Error: el monto debe ser mayor a 0");
        }
    }

    transferir(cuentaDestino, monto) {
        if (monto > this.#saldo) {
            console.log(`Error: saldo insuficiente para transferir $${monto}`);
        } else if (monto > 0) {
            this.#saldo -= monto;
            cuentaDestino.depositarTransferencia(monto);
            console.log(`✓ Transferencia de $${monto} realizada`);
        }
    }

    depositarTransferencia(monto) {
        this.#saldo += monto;
    }

    obtenerSaldo() {
        return this.#saldo;
    }

    mostrarInfo() {
        console.log(`${this.constructor.name} - Titular: ${this.titular}, Saldo: $${this.#saldo}`);
    }
}

class CuentaAhorro extends Cuenta {
    retirar(monto) {
        if (monto > this.obtenerSaldo()) {
            console.log(`Error: no se permite sobregiro en Cuenta Ahorro. Saldo: $${this.obtenerSaldo()}`);
        } else {
            super.retirar(monto);
        }
    }
}

class CuentaCorriente extends Cuenta {
    #limitesobregiro = 500;

    retirar(monto) {
        const saldoDisponible = this.obtenerSaldo() + this.#limitesobregiro;
        if (monto > saldoDisponible) {
            console.log(`Error: ha excedido el límite de sobregiro. Disponible: $${saldoDisponible}`);
        } else {
            super.retirar(monto);
        }
    }
}

console.log("=== EJERCICIO 17: ENCAPSULACIÓN Y POLIMORFISMO ===\n");

const cuentaAhorro = new CuentaAhorro("Juan Perez", 1000);
const cuentaCorriente = new CuentaCorriente("Maria Lopez", 500);

cuentaAhorro.mostrarInfo();
cuentaCorriente.mostrarInfo();

console.log("\n--- Operaciones en Cuenta Ahorro ---");
cuentaAhorro.depositar(500);
cuentaAhorro.retirar(1200);
cuentaAhorro.retirar(500);

console.log("\n--- Operaciones en Cuenta Corriente ---");
cuentaCorriente.depositar(300);
cuentaCorriente.retirar(600);
cuentaCorriente.retirar(500);

console.log("\n--- Transferencia ---");
cuentaAhorro.transferir(cuentaCorriente, 300);

cuentaAhorro.mostrarInfo();
cuentaCorriente.mostrarInfo();