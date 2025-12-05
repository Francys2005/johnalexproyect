// Sistema de Contacto
class Contacto {
    constructor() {
        this.formulario = document.getElementById('formularioContacto');
        this.inicializar();
    }

    inicializar() {
        if (this.formulario) {
            this.formulario.addEventListener('submit', (e) => this.manejarEnvio(e));
        }
    }

    manejarEnvio(e) {
        e.preventDefault();

        const nombre = document.getElementById('contacto-nombre').value.trim();
        const apellido = document.getElementById('contacto-apellido').value.trim();
        const email = document.getElementById('contacto-email').value.trim();
        const telefono = document.getElementById('contacto-telefono').value.trim();
        const asunto = document.getElementById('contacto-asunto').value;
        const mensaje = document.getElementById('contacto-mensaje').value.trim();
        const terminos = document.getElementById('contacto-terminos').checked;

        // Validaciones
        if (!nombre || !apellido || !email || !telefono || !asunto || !mensaje) {
            this.mostrarAlerta('Por favor completa todos los campos', 'warning');
            return;
        }

        if (!this.validarEmail(email)) {
            this.mostrarAlerta('Por favor ingresa un email válido', 'warning');
            return;
        }

        if (!terminos) {
            this.mostrarAlerta('Debes aceptar los términos y condiciones', 'warning');
            return;
        }

        // Simular envío
        this.enviarContacto(nombre, apellido, email, telefono, asunto, mensaje);
    }

    validarEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    enviarContacto(nombre, apellido, email, telefono, asunto, mensaje) {
        // Crear objeto con los datos
        const datos = {
            nombre,
            apellido,
            email,
            telefono,
            asunto,
            mensaje,
            fecha: new Date().toLocaleString('es-CO'),
            id: Date.now()
        };

        // Guardar en localStorage (simulando base de datos)
        let contactos = this.cargarContactos();
        contactos.push(datos);
        localStorage.setItem('contactos', JSON.stringify(contactos));

        // Mostrar éxito
        this.mostrarAlerta(
            '¡Mensaje enviado correctamente! Nos pondremos en contacto contigo pronto.',
            'success'
        );

        // Limpiar formulario
        this.formulario.reset();

        // Log del mensaje (para verificación)
        console.log('Mensaje de contacto:', datos);
    }

    cargarContactos() {
        const contactos = localStorage.getItem('contactos');
        return contactos ? JSON.parse(contactos) : [];
    }

    mostrarAlerta(mensaje, tipo) {
        const alertaHTML = `
            <div class="alert alert-${tipo} alert-dismissible fade show position-fixed" role="alert" style="top: 100px; right: 20px; z-index: 9999; min-width: 300px;">
                <i class="bi bi-${tipo === 'success' ? 'check-circle' : 'exclamation-triangle'}"></i>
                ${mensaje}
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
        `;

        const contenedor = document.createElement('div');
        contenedor.innerHTML = alertaHTML;
        document.body.appendChild(contenedor);

        // Auto-eliminar después de 4 segundos
        setTimeout(() => {
            contenedor.remove();
        }, 4000);
    }

    obtenerContactos() {
        return this.cargarContactos();
    }

    limpiarContactos() {
        localStorage.removeItem('contactos');
    }
}

// Inicializar contacto cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.contacto = new Contacto();
});
