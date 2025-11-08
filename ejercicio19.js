class Notificacion {
    constructor(destinatario, mensaje) {
        this.destinatario = destinatario;
        this.mensaje = mensaje;
    }

    enviar() {
        console.log("Notificación base");
    }
}

class Email extends Notificacion {
    enviar() {
        console.log(`📧 Email enviado a ${this.destinatario}: ${this.mensaje}`);
    }
}

class SMS extends Notificacion {
    enviar() {
        console.log(`📱 SMS enviado a ${this.destinatario}: ${this.mensaje}`);
    }
}

class Push extends Notificacion {
    enviar() {
        console.log(`🔔 Notificación Push a ${this.destinatario}: ${this.mensaje}`);
    }
}

function procesarNotificaciones(notificaciones) {
    console.log("=== PROCESANDO NOTIFICACIONES ===\n");
    notificaciones.forEach(notificacion => {
        notificacion.enviar();
    });
}

console.log("=== EJERCICIO 19: POLIMORFISMO ===\n");

const notificaciones = [
    new Email("juan@email.com", "Bienvenido a nuestro sistema"),
    new SMS("+51987654321", "Tu código es: 123456"),
    new Push("usuario123", "Tienes un nuevo mensaje"),
    new Email("maria@email.com", "Tu pedido ha sido confirmado"),
    new SMS("+51912345678", "Tu compra fue exitosa"),
    new Push("usuario456", "Actualización disponible")
];

procesarNotificaciones(notificaciones);