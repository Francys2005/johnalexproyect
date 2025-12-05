// Sistema de Carrito de Compras
class Carrito {
    constructor() {
        this.items = this.cargarCarrito();
        this.envio = 50000;
        this.inicializar();
    }

    inicializar() {
        this.agregarEventListeners();
        this.actualizarCarrito();
    }

    agregarEventListeners() {
        // Agregar eventos a todos los botones de agregar al carrito
        document.querySelectorAll('.agregar-carrito').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const id = btn.dataset.id;
                const nombre = btn.dataset.nombre;
                const precio = parseInt(btn.dataset.precio);
                this.agregarProducto(id, nombre, precio);
            });
        });
    }

    agregarProducto(id, nombre, precio) {
        const productoExistente = this.items.find(item => item.id === id);

        if (productoExistente) {
            productoExistente.cantidad++;
        } else {
            this.items.push({
                id,
                nombre,
                precio,
                cantidad: 1
            });
        }

        this.guardarCarrito();
        this.actualizarCarrito();
        this.mostrarNotificacion(`"${nombre}" agregado al carrito`);
    }

    eliminarProducto(id) {
        this.items = this.items.filter(item => item.id !== id);
        this.guardarCarrito();
        this.actualizarCarrito();
    }

    actualizarCantidad(id, cantidad) {
        if (cantidad <= 0) {
            this.eliminarProducto(id);
            return;
        }

        const producto = this.items.find(item => item.id === id);
        if (producto) {
            producto.cantidad = cantidad;
            this.guardarCarrito();
            this.actualizarCarrito();
        }
    }

    actualizarCarrito() {
        this.actualizarContador();
        this.actualizarVista();
        this.actualizarTotales();
    }

    actualizarContador() {
        const total = this.items.reduce((sum, item) => sum + item.cantidad, 0);
        document.getElementById('carrito-count').textContent = total;
    }

    actualizarVista() {
        const contenedor = document.getElementById('carrito-items');

        if (this.items.length === 0) {
            contenedor.innerHTML = '<p class="text-center text-muted">Tu carrito está vacío</p>';
            return;
        }

        let html = '<div class="table-responsive"><table class="table table-sm">';
        html += '<thead style="background-color: #f8f9fa;"><tr><th>Producto</th><th>Precio</th><th>Cantidad</th><th>Subtotal</th><th>Acción</th></tr></thead><tbody>';

        this.items.forEach(item => {
            const subtotal = item.precio * item.cantidad;
            html += `
                <tr>
                    <td><strong>${item.nombre}</strong></td>
                    <td>$${this.formatearPrecio(item.precio)}</td>
                    <td>
                        <div class="input-group input-group-sm" style="width: 80px;">
                            <button class="btn btn-outline-secondary btn-decrementar" data-id="${item.id}">-</button>
                            <input type="text" class="form-control text-center" value="${item.cantidad}" disabled>
                            <button class="btn btn-outline-secondary btn-incrementar" data-id="${item.id}">+</button>
                        </div>
                    </td>
                    <td style="color: #F58E27; font-weight: bold;">$${this.formatearPrecio(subtotal)}</td>
                    <td>
                        <button class="btn btn-sm btn-outline-danger btn-eliminar" data-id="${item.id}">
                            <i class="bi bi-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
        });

        html += '</tbody></table></div>';
        contenedor.innerHTML = html;

        // Agregar eventos a los nuevos botones
        contenedor.querySelectorAll('.btn-incrementar').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.dataset.id;
                const item = this.items.find(i => i.id === id);
                this.actualizarCantidad(id, item.cantidad + 1);
            });
        });

        contenedor.querySelectorAll('.btn-decrementar').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.dataset.id;
                const item = this.items.find(i => i.id === id);
                this.actualizarCantidad(id, item.cantidad - 1);
            });
        });

        contenedor.querySelectorAll('.btn-eliminar').forEach(btn => {
            btn.addEventListener('click', () => {
                if (confirm('¿Deseas eliminar este producto del carrito?')) {
                    this.eliminarProducto(btn.dataset.id);
                }
            });
        });
    }

    actualizarTotales() {
        const subtotal = this.items.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
        const total = subtotal + this.envio;

        document.getElementById('carrito-subtotal').textContent = `$${this.formatearPrecio(subtotal)}`;
        document.getElementById('carrito-envio').textContent = `$${this.formatearPrecio(this.envio)}`;
        document.getElementById('carrito-total').textContent = `$${this.formatearPrecio(total)}`;
    }

    formatearPrecio(precio) {
        return precio.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    }

    guardarCarrito() {
        localStorage.setItem('carrito', JSON.stringify(this.items));
    }

    cargarCarrito() {
        const carrito = localStorage.getItem('carrito');
        return carrito ? JSON.parse(carrito) : [];
    }

    mostrarNotificacion(mensaje) {
        // Crear notificación temporal
        const notif = document.createElement('div');
        notif.className = 'alert alert-success alert-dismissible fade show position-fixed';
        notif.style.cssText = 'top: 100px; right: 20px; z-index: 9999; min-width: 300px;';
        notif.innerHTML = `
            <i class="bi bi-check-circle"></i> ${mensaje}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        document.body.appendChild(notif);

        setTimeout(() => {
            notif.remove();
        }, 3000);
    }

    vaciarCarrito() {
        this.items = [];
        this.guardarCarrito();
        this.actualizarCarrito();
    }
}

// Inicializar carrito cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.carrito = new Carrito();
});
