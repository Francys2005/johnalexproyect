// ==================== MÓDULO DE GESTIÓN DE PEDIDOS ====================
// Sistema completo para gestionar pedidos realizados por clientes en la tienda

class GestionPedidos {
    constructor() {
        this.inicializar();
    }

    // Inicializar el módulo
    inicializar() {
        this.cargarEventListeners();
        this.actualizarEstadisticas();
    }

    // ==================== CARGAR PEDIDOS ====================
    cargarPedidosAdmin() {
        const pedidos = JSON.parse(localStorage.getItem('pedidos')) || [];
        const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
        const tabla = document.getElementById('tabla-pedidos');

        if (pedidos.length === 0) {
            tabla.innerHTML = '<tr><td colspan="8" class="text-center text-muted-custom">No hay pedidos registrados.</td></tr>';
            return;
        }

        // Ordenar pedidos por fecha descendente (más recientes primero)
        const pedidosOrdenados = [...pedidos].sort((a, b) => {
            return new Date(b.fecha) - new Date(a.fecha);
        });

        tabla.innerHTML = pedidosOrdenados.map(pedido => {
            const usuario = usuarios.find(u => u.id === pedido.usuarioId);
            const clienteNombre = usuario ? usuario.nombre : 'Cliente No Registrado';
            
            return `
                <tr>
                    <td><strong>#${pedido.id}</strong></td>
                    <td>${clienteNombre}</td>
                    <td>${pedido.total}</td>
                    <td>${this.formatearFecha(pedido.fecha)}</td>
                    <td>
                        <span class="badge bg-info" style="text-transform: capitalize;">
                            ${pedido.metodoPago}
                        </span>
                    </td>
                    <td>${pedido.ciudad || 'N/A'}</td>
                    <td>
                        <span class="badge badge-${this.obtenerClaseBadge(pedido.estado)}">
                            ${pedido.estado}
                        </span>
                    </td>
                    <td>
                        <button class="btn btn-sm btn-edit btn-sm-custom" onclick="gestionPedidos.verDetalles(${pedido.id})" title="Ver detalles">
                            <i class="bi bi-eye"></i>
                        </button>
                        <button class="btn btn-sm btn-primary btn-sm-custom" onclick="gestionPedidos.cambiarEstado(${pedido.id})" title="Cambiar estado">
                            <i class="bi bi-arrow-repeat"></i>
                        </button>
                        <button class="btn btn-sm btn-delete btn-sm-custom" onclick="gestionPedidos.eliminarPedido(${pedido.id})" title="Eliminar">
                            <i class="bi bi-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    }

    // Ver detalles de un pedido
    verDetalles(pedidoId) {
        const pedidos = JSON.parse(localStorage.getItem('pedidos')) || [];
        const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
        const pedido = pedidos.find(p => p.id === pedidoId);

        if (!pedido) {
            alert('Pedido no encontrado');
            return;
        }

        const usuario = usuarios.find(u => u.id === pedido.usuarioId);
        const estadoClase = this.obtenerClaseBadge(pedido.estado);

        const contenido = `
            <div class="row mb-4">
                <div class="col-md-6">
                    <div class="card border-0" style="box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                        <div class="card-body">
                            <h5 style="color: #F58E27; margin-bottom: 15px;">
                                <i class="bi bi-receipt"></i> Información del Pedido
                            </h5>
                            <p><strong>ID:</strong> #${pedido.id}</p>
                            <p><strong>Fecha:</strong> ${this.formatearFecha(pedido.fecha)}</p>
                            <p><strong>Total:</strong> <span style="font-size: 1.2em; color: #F58E27; font-weight: bold;">${pedido.total}</span></p>
                            <p><strong>Estado:</strong> <span class="badge badge-${estadoClase}">${pedido.estado}</span></p>
                        </div>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="card border-0" style="box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                        <div class="card-body">
                            <h5 style="color: #F58E27; margin-bottom: 15px;">
                                <i class="bi bi-person"></i> Cliente
                            </h5>
                            <p><strong>Nombre:</strong> ${usuario ? usuario.nombre : 'No registrado'}</p>
                            <p><strong>Email:</strong> ${usuario ? usuario.email : 'N/A'}</p>
                            <p><strong>Teléfono:</strong> ${usuario ? usuario.telefono : 'N/A'}</p>
                            <p><strong>Método de Pago:</strong> <span class="badge bg-info">${pedido.metodoPago}</span></p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="row">
                <div class="col-12">
                    <div class="card border-0" style="box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                        <div class="card-body">
                            <h5 style="color: #F58E27; margin-bottom: 15px;">
                                <i class="bi bi-geo-alt"></i> Información de Entrega
                            </h5>
                            <div class="row">
                                <div class="col-md-6">
                                    <p><strong>Dirección:</strong></p>
                                    <p style="color: #666;">${pedido.direccion}</p>
                                </div>
                                <div class="col-md-3">
                                    <p><strong>Ciudad:</strong></p>
                                    <p style="color: #666;">${pedido.ciudad || 'N/A'}</p>
                                </div>
                                <div class="col-md-3">
                                    <p><strong>Código Postal:</strong></p>
                                    <p style="color: #666;">${pedido.codigoPostal || 'N/A'}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div style="margin-top: 20px; padding: 15px; background: #f0f0f0; border-radius: 5px;">
                <p style="margin: 0; color: #666; font-size: 0.9rem;">
                    <i class="bi bi-info-circle"></i> 
                    <strong>Nota:</strong> Este pedido fue registrado el ${this.formatearFecha(pedido.fecha)}
                </p>
            </div>
        `;

        document.getElementById('detalles-pedido-content').innerHTML = contenido;
        
        // Guardar ID del pedido actual
        window.pedidoActualId = pedidoId;
        
        const modal = new bootstrap.Modal(document.getElementById('modalDetallesPedido'));
        modal.show();
    }

    // Cambiar estado del pedido
    cambiarEstado(pedidoId) {
        let pedidos = JSON.parse(localStorage.getItem('pedidos')) || [];
        const pedido = pedidos.find(p => p.id === pedidoId);

        if (!pedido) {
            alert('Pedido no encontrado');
            return;
        }

        const estadosDisponibles = {
            'Pendiente de confirmación': 'En preparación',
            'En preparación': 'Enviado',
            'Enviado': 'Entregado',
            'Entregado': 'Completado'
        };

        const nuevoEstado = estadosDisponibles[pedido.estado];

        if (!nuevoEstado) {
            alert('Este pedido ya está en estado final (Completado)');
            return;
        }

        if (confirm(`¿Cambiar estado a "${nuevoEstado}"?`)) {
            pedido.estado = nuevoEstado;
            localStorage.setItem('pedidos', JSON.stringify(pedidos));
            
            this.cargarPedidosAdmin();
            
            alert(`✅ Estado actualizado a: ${nuevoEstado}`);
            this.mostrarNotificacionEstado(pedido.id, nuevoEstado);
        }
    }

    // Mostrar notificación de cambio de estado
    mostrarNotificacionEstado(pedidoId, nuevoEstado) {
        const notificacion = document.createElement('div');
        notificacion.className = 'alert alert-success alert-dismissible fade show';
        notificacion.style.position = 'fixed';
        notificacion.style.top = '20px';
        notificacion.style.right = '20px';
        notificacion.style.zIndex = '9999';
        notificacion.style.width = '350px';
        notificacion.innerHTML = `
            <i class="bi bi-check-circle"></i> 
            <strong>Pedido #${pedidoId}</strong> - Estado actualizado a: <strong>${nuevoEstado}</strong>
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        document.body.appendChild(notificacion);
        
        setTimeout(() => {
            notificacion.remove();
        }, 5000);
    }

    // Eliminar un pedido
    eliminarPedido(pedidoId) {
        if (!confirm('⚠️ ¿Estás seguro de que deseas eliminar este pedido? Esta acción no se puede deshacer.')) {
            return;
        }

        let pedidos = JSON.parse(localStorage.getItem('pedidos')) || [];
        const pedidoAEliminar = pedidos.find(p => p.id === pedidoId);

        if (!pedidoAEliminar) {
            alert('Pedido no encontrado');
            return;
        }

        pedidos = pedidos.filter(p => p.id !== pedidoId);
        localStorage.setItem('pedidos', JSON.stringify(pedidos));

        this.cargarPedidosAdmin();
        alert(`✅ Pedido #${pedidoId} eliminado correctamente`);
    }

    // ==================== FILTROS Y BÚSQUEDA ====================
    filtrarPedidos(filtro) {
        const pedidos = JSON.parse(localStorage.getItem('pedidos')) || [];
        const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
        const tabla = document.getElementById('tabla-pedidos');

        if (pedidos.length === 0) {
            tabla.innerHTML = '<tr><td colspan="8" class="text-center text-muted-custom">No hay pedidos registrados.</td></tr>';
            return;
        }

        let pedidosFiltrados = [...pedidos];

        // Filtrar por estado
        if (filtro && filtro !== 'todos') {
            pedidosFiltrados = pedidosFiltrados.filter(p => p.estado === filtro);
        }

        if (pedidosFiltrados.length === 0) {
            tabla.innerHTML = `<tr><td colspan="8" class="text-center text-muted-custom">No hay pedidos con estado "${filtro}"</td></tr>`;
            return;
        }

        // Ordenar por fecha descendente
        pedidosFiltrados.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

        tabla.innerHTML = pedidosFiltrados.map(pedido => {
            const usuario = usuarios.find(u => u.id === pedido.usuarioId);
            const clienteNombre = usuario ? usuario.nombre : 'Cliente No Registrado';
            
            return `
                <tr>
                    <td><strong>#${pedido.id}</strong></td>
                    <td>${clienteNombre}</td>
                    <td>${pedido.total}</td>
                    <td>${this.formatearFecha(pedido.fecha)}</td>
                    <td>
                        <span class="badge bg-info" style="text-transform: capitalize;">
                            ${pedido.metodoPago}
                        </span>
                    </td>
                    <td>${pedido.ciudad || 'N/A'}</td>
                    <td>
                        <span class="badge badge-${this.obtenerClaseBadge(pedido.estado)}">
                            ${pedido.estado}
                        </span>
                    </td>
                    <td>
                        <button class="btn btn-sm btn-edit btn-sm-custom" onclick="gestionPedidos.verDetalles(${pedido.id})" title="Ver detalles">
                            <i class="bi bi-eye"></i>
                        </button>
                        <button class="btn btn-sm btn-primary btn-sm-custom" onclick="gestionPedidos.cambiarEstado(${pedido.id})" title="Cambiar estado">
                            <i class="bi bi-arrow-repeat"></i>
                        </button>
                        <button class="btn btn-sm btn-delete btn-sm-custom" onclick="gestionPedidos.eliminarPedido(${pedido.id})" title="Eliminar">
                            <i class="bi bi-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    }

    // Buscar pedidos por ID o cliente
    buscarPedidos(termino) {
        const pedidos = JSON.parse(localStorage.getItem('pedidos')) || [];
        const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
        const tabla = document.getElementById('tabla-pedidos');
        const terminoLower = termino.toLowerCase().trim();

        if (!termino) {
            this.cargarPedidosAdmin();
            return;
        }

        let pedidosEncontrados = pedidos.filter(pedido => {
            const usuario = usuarios.find(u => u.id === pedido.usuarioId);
            const clienteNombre = usuario ? usuario.nombre : 'Cliente No Registrado';
            
            return pedido.id.toString().includes(terminoLower) ||
                   clienteNombre.toLowerCase().includes(terminoLower) ||
                   pedido.ciudad?.toLowerCase().includes(terminoLower) ||
                   pedido.total.includes(termino);
        });

        if (pedidosEncontrados.length === 0) {
            tabla.innerHTML = `<tr><td colspan="8" class="text-center text-muted-custom">No se encontraron pedidos con: "${termino}"</td></tr>`;
            return;
        }

        tabla.innerHTML = pedidosEncontrados.map(pedido => {
            const usuario = usuarios.find(u => u.id === pedido.usuarioId);
            const clienteNombre = usuario ? usuario.nombre : 'Cliente No Registrado';
            
            return `
                <tr>
                    <td><strong>#${pedido.id}</strong></td>
                    <td>${clienteNombre}</td>
                    <td>${pedido.total}</td>
                    <td>${this.formatearFecha(pedido.fecha)}</td>
                    <td>
                        <span class="badge bg-info" style="text-transform: capitalize;">
                            ${pedido.metodoPago}
                        </span>
                    </td>
                    <td>${pedido.ciudad || 'N/A'}</td>
                    <td>
                        <span class="badge badge-${this.obtenerClaseBadge(pedido.estado)}">
                            ${pedido.estado}
                        </span>
                    </td>
                    <td>
                        <button class="btn btn-sm btn-edit btn-sm-custom" onclick="gestionPedidos.verDetalles(${pedido.id})" title="Ver detalles">
                            <i class="bi bi-eye"></i>
                        </button>
                        <button class="btn btn-sm btn-primary btn-sm-custom" onclick="gestionPedidos.cambiarEstado(${pedido.id})" title="Cambiar estado">
                            <i class="bi bi-arrow-repeat"></i>
                        </button>
                        <button class="btn btn-sm btn-delete btn-sm-custom" onclick="gestionPedidos.eliminarPedido(${pedido.id})" title="Eliminar">
                            <i class="bi bi-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    }

    // ==================== ESTADÍSTICAS ====================
    actualizarEstadisticas() {
        const pedidos = JSON.parse(localStorage.getItem('pedidos')) || [];

        if (pedidos.length === 0) {
            document.getElementById('stat-pedidos-total').textContent = '0';
            document.getElementById('stat-pedidos-pendientes').textContent = '0';
            document.getElementById('stat-pedidos-completados').textContent = '0';
            document.getElementById('stat-ingresos-pedidos').textContent = '$0';
            return;
        }

        const pendientes = pedidos.filter(p => p.estado !== 'Completado').length;
        const completados = pedidos.filter(p => p.estado === 'Completado').length;
        const ingresos = pedidos.reduce((sum, p) => {
            const monto = parseFloat(p.total.replace(/\D/g, ''));
            return sum + monto;
        }, 0);

        document.getElementById('stat-pedidos-total').textContent = pedidos.length;
        document.getElementById('stat-pedidos-pendientes').textContent = pendientes;
        document.getElementById('stat-pedidos-completados').textContent = completados;
        document.getElementById('stat-ingresos-pedidos').textContent = this.formatearPrecio(ingresos);
    }

    // ==================== EVENTOS ====================
    cargarEventListeners() {
        // Filtro por estado
        const filtroEstado = document.getElementById('filtro-estado-pedido');
        if (filtroEstado) {
            filtroEstado.addEventListener('change', (e) => {
                this.filtrarPedidos(e.target.value);
            });
        }

        // Búsqueda
        const inputBusqueda = document.getElementById('buscar-pedido');
        if (inputBusqueda) {
            inputBusqueda.addEventListener('input', (e) => {
                this.buscarPedidos(e.target.value);
            });
        }

        // Exportar a CSV
        const btnExportar = document.getElementById('btn-exportar-pedidos');
        if (btnExportar) {
            btnExportar.addEventListener('click', () => {
                this.exportarPedidosCSV();
            });
        }
    }

    // ==================== EXPORTAR ====================
    exportarPedidosCSV() {
        const pedidos = JSON.parse(localStorage.getItem('pedidos')) || [];
        const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

        if (pedidos.length === 0) {
            alert('No hay pedidos para exportar');
            return;
        }

        let csv = 'ID,Cliente,Total,Fecha,Método Pago,Ciudad,Estado\n';

        pedidos.forEach(pedido => {
            const usuario = usuarios.find(u => u.id === pedido.usuarioId);
            const clienteNombre = usuario ? usuario.nombre : 'Cliente No Registrado';
            
            csv += `${pedido.id},"${clienteNombre}","${pedido.total}","${pedido.fecha}","${pedido.metodoPago}","${pedido.ciudad || 'N/A'}","${pedido.estado}"\n`;
        });

        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);

        link.setAttribute('href', url);
        link.setAttribute('download', `pedidos_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        alert('✅ Pedidos exportados a CSV correctamente');
    }

    // ==================== UTILIDADES ====================
    formatearFecha(fecha) {
        return new Date(fecha).toLocaleDateString('es-CO', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    formatearPrecio(precio) {
        if (typeof precio === 'string') {
            precio = parseFloat(precio.replace(/\D/g, ''));
        }
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0
        }).format(precio);
    }

    obtenerClaseBadge(estado) {
        const estados = {
            'Pendiente de confirmación': 'warning',
            'En preparación': 'info',
            'Enviado': 'primary',
            'Entregado': 'success',
            'Completado': 'success'
        };
        return estados[estado] || 'secondary';
    }

    // ==================== CARGAR PEDIDOS DEL CLIENTE ====================
    cargarPedidosCliente() {
        const pedidos = JSON.parse(localStorage.getItem('pedidos')) || [];
        const usuarioActual = auth.getSesionActiva();
        
        if (!usuarioActual) {
            return;
        }

        // Filtrar pedidos del usuario actual
        const pedidosDelCliente = pedidos.filter(p => p.usuarioId === usuarioActual.id);
        const tabla = document.getElementById('tabla-pedidos');

        if (pedidosDelCliente.length === 0) {
            tabla.innerHTML = '<tr><td colspan="8" class="text-center text-muted-custom">Aún no has realizado pedidos.</td></tr>';
            return;
        }

        // Ordenar pedidos por fecha descendente (más recientes primero)
        const pedidosOrdenados = [...pedidosDelCliente].sort((a, b) => {
            return new Date(b.fecha) - new Date(a.fecha);
        });

        tabla.innerHTML = pedidosOrdenados.map(pedido => {
            return `
                <tr>
                    <td><strong>#${pedido.id}</strong></td>
                    <td>${pedido.clienteNombre || usuarioActual.nombre}</td>
                    <td>${pedido.total}</td>
                    <td>${this.formatearFecha(pedido.fecha)}</td>
                    <td>
                        <span class="badge bg-info" style="text-transform: capitalize;">
                            ${pedido.metodoPago}
                        </span>
                    </td>
                    <td>${pedido.ciudad || 'N/A'}</td>
                    <td>
                        <span class="badge badge-${this.obtenerClaseBadge(pedido.estado)}">
                            ${pedido.estado}
                        </span>
                    </td>
                    <td>
                        <button class="btn btn-sm btn-primary" onclick="gestionPedidos.verDetalles(${pedido.id})">
                            <i class="bi bi-eye"></i> Ver
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    }

    // Actualizar estadísticas para clientes
    actualizarEstadisticasCliente() {
        const pedidos = JSON.parse(localStorage.getItem('pedidos')) || [];
        const usuarioActual = auth.getSesionActiva();

        if (!usuarioActual || pedidos.length === 0) {
            document.getElementById('stat-pedidos-total').textContent = '0';
            document.getElementById('stat-pedidos-pendientes').textContent = '0';
            document.getElementById('stat-pedidos-completados').textContent = '0';
            document.getElementById('stat-ingresos-pedidos').textContent = '$0';
            return;
        }

        // Filtrar solo los pedidos del cliente
        const pedidosCliente = pedidos.filter(p => p.usuarioId === usuarioActual.id);
        
        const pendientes = pedidosCliente.filter(p => p.estado !== 'Completado' && p.estado !== 'Entregado').length;
        const completados = pedidosCliente.filter(p => p.estado === 'Completado' || p.estado === 'Entregado').length;
        const ingresos = pedidosCliente.reduce((sum, p) => {
            const monto = parseFloat(p.total.replace(/\D/g, ''));
            return sum + monto;
        }, 0);

        document.getElementById('stat-pedidos-total').textContent = pedidosCliente.length;
        document.getElementById('stat-pedidos-pendientes').textContent = pendientes;
        document.getElementById('stat-pedidos-completados').textContent = completados;
        document.getElementById('stat-ingresos-pedidos').textContent = this.formatearPrecio(ingresos);
    }
}

// Crear instancia global
const gestionPedidos = new GestionPedidos();
