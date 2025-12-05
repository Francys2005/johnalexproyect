// ==================== INICIALIZACIÓN ====================
// Verificar si el usuario está autenticado
window.addEventListener('DOMContentLoaded', function() {
    inicializarSistema();
});

function inicializarSistema() {
    const usuarioActual = JSON.parse(localStorage.getItem('usuarioActual'));
    
    if (!usuarioActual) {
        // Redirigir al login si no hay usuario autenticado
        window.location.href = './login.html';
        return;
    }

    // Cargar datos iniciales de localStorage
    cargarDatosIniciales();
    
    // Mostrar información del usuario
    mostrarUsuarioActual(usuarioActual);
    
    // Configurar menú según el rol
    configurarMenu(usuarioActual.rol);
    
    // Cargar sección inicial
    mostrarSeccion('section-dashboard');
    
    // Actualizar estadísticas
    actualizarEstadisticas();
    
    // Event listeners
    configurarEventListeners();
}

// ==================== DATOS INICIALES ====================
function cargarDatosIniciales() {
    // Crear usuario admin por defecto si no existe
    let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    
    if (usuarios.length === 0) {
        const adminDefault = {
            id: Date.now(),
            nombre: 'Administrador',
            email: 'admin@johnalexdecor.com',
            username: 'admin',
            password: 'admin123',
            rol: 'admin',
            telefono: '3001234567',
            direccion: 'Centro Administrativo',
            fecha_registro: new Date().toLocaleString()
        };
        usuarios.push(adminDefault);
        localStorage.setItem('usuarios', JSON.stringify(usuarios));
    }

    // Crear productos de ejemplo si no existen
    let productos = JSON.parse(localStorage.getItem('productos')) || [];
    
    if (productos.length === 0) {
        const productosDefault = [
            {
                id: 1,
                nombre: 'Cama Base King',
                categoria: 'basecamas',
                precio: 450000,
                stock: 15,
                descripcion: 'Base King con soporte firme y durable'
            },
            {
                id: 2,
                nombre: 'Cama Soltería',
                categoria: 'basecamas',
                precio: 350000,
                stock: 20,
                descripcion: 'Individual con estructura robusta'
            },
            {
                id: 3,
                nombre: 'Comedor 4 Puestos',
                categoria: 'comedores',
                precio: 860000,
                stock: 8,
                descripcion: 'Mesa y 4 sillas incluidas'
            },
            {
                id: 4,
                nombre: 'Espaldar Queen',
                categoria: 'espaldares',
                precio: 860000,
                stock: 12,
                descripcion: 'Elegante y moderno para cama Queen'
            },
            {
                id: 5,
                nombre: 'Tocador Hello Kitty',
                categoria: 'tocadores',
                precio: 450000,
                stock: 5,
                descripcion: 'Tocador infantil con espejo y almacenamiento'
            },
            {
                id: 6,
                nombre: 'Colchón Premium',
                categoria: 'colchones',
                precio: 450000,
                stock: 25,
                descripcion: 'Colchón de alta densidad para descanso perfecto'
            }
        ];
        localStorage.setItem('productos', JSON.stringify(productosDefault));
    }
}

// ==================== USUARIO ACTUAL ====================
function mostrarUsuarioActual(usuario) {
    document.getElementById('user-name').textContent = usuario.nombre;
    document.getElementById('user-role').textContent = usuario.rol === 'admin' ? 'Administrador' : 'Cliente';
    document.getElementById('user-avatar').textContent = usuario.nombre.charAt(0).toUpperCase();
    document.getElementById('sidebar-role').textContent = usuario.rol === 'admin' ? 'Administrador' : 'Cliente';
}

// ==================== CONFIGURAR MENÚ ====================
function configurarMenu(rol) {
    const sidebarMenu = document.getElementById('sidebar-menu');
    sidebarMenu.innerHTML = '';

    if (rol === 'admin') {
        const menuAdmin = [
            { icon: 'bi-speedometer2', label: 'Dashboard', seccion: 'section-dashboard' },
            { icon: 'bi-boxes', label: 'Productos', seccion: 'section-productos' },
            { icon: 'bi-receipt', label: 'Pedidos', seccion: 'section-pedidos' },
            { icon: 'bi-people', label: 'Usuarios', seccion: 'section-usuarios' },
            { icon: 'bi-bar-chart', label: 'Reportes', seccion: 'section-reportes' }
        ];

        menuAdmin.forEach(item => {
            const li = document.createElement('li');
            li.innerHTML = `<a href="#" class="menu-link" data-seccion="${item.seccion}"><i class="bi ${item.icon}"></i> <span>${item.label}</span></a>`;
            sidebarMenu.appendChild(li);
        });
    } else {
        const menuCliente = [
            { icon: 'bi-house', label: 'Inicio', seccion: 'section-dashboard' },
            { icon: 'bi-bag-check', label: 'Mis Pedidos', seccion: 'section-mis-pedidos' },
            { icon: 'bi-person-circle', label: 'Mi Perfil', seccion: 'section-perfil' }
        ];

        menuCliente.forEach(item => {
            const li = document.createElement('li');
            li.innerHTML = `<a href="#" class="menu-link" data-seccion="${item.seccion}"><i class="bi ${item.icon}"></i> <span>${item.label}</span></a>`;
            sidebarMenu.appendChild(li);
        });
    }

    // Event listeners para menú
    document.querySelectorAll('.menu-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const seccion = this.getAttribute('data-seccion');
            mostrarSeccion(seccion);
        });
    });
}

// ==================== NAVEGACIÓN ====================
function mostrarSeccion(seccionId) {
    // Ocultar todas las secciones
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // Mostrar la sección seleccionada
    const seccion = document.getElementById(seccionId);
    if (seccion) {
        seccion.classList.add('active');
        
        // Actualizar título de la página
        const titulos = {
            'section-dashboard': 'Dashboard Principal',
            'section-productos': 'Gestión de Productos',
            'section-pedidos': 'Historial de Pedidos',
            'section-usuarios': 'Gestión de Usuarios',
            'section-mis-pedidos': 'Mis Pedidos',
            'section-perfil': 'Mi Perfil',
            'section-reportes': 'Reportes y Análisis'
        };
        document.getElementById('page-title').textContent = titulos[seccionId] || 'Dashboard';
        
        // Actualizar menú activo
        document.querySelectorAll('.menu-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-seccion') === seccionId) {
                link.classList.add('active');
            }
        });

        // Ejecutar funciones específicas según la sección
        if (seccionId === 'section-productos') {
            cargarProductos();
        } else if (seccionId === 'section-pedidos') {
            cargarPedidosAdmin();
        } else if (seccionId === 'section-usuarios') {
            cargarUsuarios();
        } else if (seccionId === 'section-mis-pedidos') {
            cargarMisPedidos();
        } else if (seccionId === 'section-perfil') {
            cargarPerfil();
        } else if (seccionId === 'section-reportes') {
            cargarReportes();
        }
    }
}

// ==================== ESTADÍSTICAS ====================
function actualizarEstadisticas() {
    const productos = JSON.parse(localStorage.getItem('productos')) || [];
    const pedidos = JSON.parse(localStorage.getItem('pedidos')) || [];
    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

    // Calcular estadísticas
    const totalProductos = productos.length;
    const totalPedidos = pedidos.length;
    const totalUsuarios = usuarios.length;
    const ingresosTotales = pedidos.reduce((sum, pedido) => {
        const total = parseFloat(pedido.total.replace(/\D/g, ''));
        return sum + total;
    }, 0);

    // Mostrar en tarjetas
    document.getElementById('stat-productos').textContent = totalProductos;
    document.getElementById('stat-pedidos').textContent = totalPedidos;
    document.getElementById('stat-usuarios').textContent = totalUsuarios;
    document.getElementById('stat-ingresos').textContent = formatearPrecio(ingresosTotales);
}

// ==================== GESTIÓN DE PRODUCTOS ====================
function cargarProductos() {
    const productos = JSON.parse(localStorage.getItem('productos')) || [];
    const tabla = document.getElementById('tabla-productos');

    if (productos.length === 0) {
        tabla.innerHTML = '<tr><td colspan="5" class="text-center text-muted-custom">No hay productos. Crea uno para comenzar.</td></tr>';
        return;
    }

    tabla.innerHTML = productos.map(producto => `
        <tr>
            <td>${producto.nombre}</td>
            <td><span class="badge bg-info">${producto.categoria}</span></td>
            <td>${formatearPrecio(producto.precio)}</td>
            <td>
                <span class="badge ${producto.stock > 10 ? 'bg-success' : producto.stock > 0 ? 'bg-warning' : 'bg-danger'}">
                    ${producto.stock}
                </span>
            </td>
            <td>
                <button class="btn btn-sm btn-edit btn-sm-custom" onclick="editarProducto(${producto.id})">
                    <i class="bi bi-pencil"></i> Editar
                </button>
                <button class="btn btn-sm btn-delete btn-sm-custom" onclick="eliminarProducto(${producto.id})">
                    <i class="bi bi-trash"></i> Eliminar
                </button>
            </td>
        </tr>
    `).join('');
}

document.getElementById('form-producto').addEventListener('submit', function(e) {
    e.preventDefault();

    const nombre = document.getElementById('prod-nombre').value.trim();
    const categoria = document.getElementById('prod-categoria').value;
    const precio = parseFloat(document.getElementById('prod-precio').value);
    const stock = parseInt(document.getElementById('prod-stock').value);
    const descripcion = document.getElementById('prod-descripcion').value.trim();

    if (!nombre || !categoria || !precio || !stock || !descripcion) {
        alert('Por favor completa todos los campos.');
        return;
    }

    const productos = JSON.parse(localStorage.getItem('productos')) || [];
    
    const nuevoProducto = {
        id: Math.max(0, ...productos.map(p => p.id)) + 1,
        nombre,
        categoria,
        precio,
        stock,
        descripcion,
        fecha_creacion: new Date().toLocaleString()
    };

    productos.push(nuevoProducto);
    localStorage.setItem('productos', JSON.stringify(productos));

    alert('Producto agregado correctamente.');
    document.getElementById('form-producto').reset();
    cargarProductos();
    actualizarEstadisticas();
});

function editarProducto(id) {
    const productos = JSON.parse(localStorage.getItem('productos')) || [];
    const producto = productos.find(p => p.id === id);

    if (!producto) return;

    const nuevoNombre = prompt('Nombre:', producto.nombre);
    if (!nuevoNombre) return;

    const nuevoStock = prompt('Stock:', producto.stock);
    if (!nuevoStock) return;

    producto.nombre = nuevoNombre;
    producto.stock = parseInt(nuevoStock);

    localStorage.setItem('productos', JSON.stringify(productos));
    cargarProductos();
    alert('Producto actualizado correctamente.');
}

function eliminarProducto(id) {
    if (!confirm('¿Estás seguro de eliminar este producto?')) return;

    let productos = JSON.parse(localStorage.getItem('productos')) || [];
    productos = productos.filter(p => p.id !== id);

    localStorage.setItem('productos', JSON.stringify(productos));
    cargarProductos();
    alert('Producto eliminado correctamente.');
}

// ==================== GESTIÓN DE PEDIDOS ====================
function cargarPedidosAdmin() {
    const pedidos = JSON.parse(localStorage.getItem('pedidos')) || [];
    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    const tabla = document.getElementById('tabla-pedidos');

    if (pedidos.length === 0) {
        tabla.innerHTML = '<tr><td colspan="7" class="text-center text-muted-custom">No hay pedidos registrados.</td></tr>';
        return;
    }

    tabla.innerHTML = pedidos.map(pedido => {
        const usuario = usuarios.find(u => u.id === pedido.usuarioId);
        const clienteNombre = usuario ? usuario.nombre : 'Cliente Desconocido';
        
        return `
            <tr>
                <td><strong>${pedido.id}</strong></td>
                <td>${clienteNombre}</td>
                <td>${pedido.total}</td>
                <td>${pedido.fecha}</td>
                <td>${pedido.metodoPago}</td>
                <td>
                    <span class="badge badge-${pedido.estado === 'Completado' ? 'completed' : 'pending'}">
                        ${pedido.estado}
                    </span>
                </td>
                <td>
                    <button class="btn btn-sm btn-edit btn-sm-custom" onclick="verDetallesPedido(${pedido.id})">
                        <i class="bi bi-eye"></i> Ver
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

function cargarMisPedidos() {
    const usuarioActual = JSON.parse(localStorage.getItem('usuarioActual'));
    const pedidos = JSON.parse(localStorage.getItem('pedidos')) || [];
    const misPedidos = pedidos.filter(p => p.usuarioId === usuarioActual.id);
    const tabla = document.getElementById('tabla-mis-pedidos');

    if (misPedidos.length === 0) {
        tabla.innerHTML = '<tr><td colspan="6" class="text-center text-muted-custom">No tienes pedidos registrados.</td></tr>';
        return;
    }

    tabla.innerHTML = misPedidos.map(pedido => `
        <tr>
            <td><strong>${pedido.id}</strong></td>
            <td>${pedido.cantidad || 1} producto(s)</td>
            <td>${pedido.total}</td>
            <td>${pedido.fecha}</td>
            <td>
                <span class="badge badge-${pedido.estado === 'Completado' ? 'completed' : 'pending'}">
                    ${pedido.estado}
                </span>
            </td>
            <td>
                <button class="btn btn-sm btn-edit btn-sm-custom" onclick="verDetallesPedido(${pedido.id})">
                    <i class="bi bi-eye"></i> Ver
                </button>
            </td>
        </tr>
    `).join('');
}

function verDetallesPedido(pedidoId) {
    const pedidos = JSON.parse(localStorage.getItem('pedidos')) || [];
    const pedido = pedidos.find(p => p.id === pedidoId);

    if (!pedido) return;

    const contenido = `
        <div class="row mb-3">
            <div class="col-md-6">
                <p><strong>ID Pedido:</strong> ${pedido.id}</p>
                <p><strong>Fecha:</strong> ${pedido.fecha}</p>
                <p><strong>Método Pago:</strong> ${pedido.metodoPago}</p>
            </div>
            <div class="col-md-6">
                <p><strong>Dirección:</strong> ${pedido.direccion}</p>
                <p><strong>Ciudad:</strong> ${pedido.ciudad}</p>
                <p><strong>Código Postal:</strong> ${pedido.codigoPostal}</p>
            </div>
        </div>
        <hr>
        <p><strong>Total:</strong> ${pedido.total}</p>
        <p><strong>Estado Actual:</strong> <span class="badge badge-${pedido.estado === 'Completado' ? 'completed' : 'pending'}">${pedido.estado}</span></p>
    `;

    document.getElementById('detalles-pedido-content').innerHTML = contenido;
    
    // Guardar ID del pedido actual para cambiar estado
    window.pedidoActualId = pedidoId;
    
    const modal = new bootstrap.Modal(document.getElementById('modalDetallesPedido'));
    modal.show();
}

document.getElementById('btn-cambiar-estado').addEventListener('click', function() {
    const pedidoId = window.pedidoActualId;
    let pedidos = JSON.parse(localStorage.getItem('pedidos')) || [];
    const pedido = pedidos.find(p => p.id === pedidoId);

    if (!pedido) return;

    const nuevoEstado = pedido.estado === 'Pendiente de confirmación' ? 'Completado' : 'Pendiente de confirmación';
    pedido.estado = nuevoEstado;

    localStorage.setItem('pedidos', JSON.stringify(pedidos));
    alert(`Estado actualizado a: ${nuevoEstado}`);
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('modalDetallesPedido'));
    modal.hide();
    
    cargarPedidosAdmin();
});

// ==================== GESTIÓN DE USUARIOS ====================
function cargarUsuarios() {
    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    const tabla = document.getElementById('tabla-usuarios');

    if (usuarios.length === 0) {
        tabla.innerHTML = '<tr><td colspan="6" class="text-center text-muted-custom">No hay usuarios registrados.</td></tr>';
        return;
    }

    tabla.innerHTML = usuarios.map(usuario => `
        <tr>
            <td>${usuario.nombre}</td>
            <td>${usuario.email}</td>
            <td>${usuario.username}</td>
            <td>${usuario.telefono || 'N/A'}</td>
            <td>
                <span class="badge badge-${usuario.rol === 'admin' ? 'admin' : 'client'}">
                    ${usuario.rol === 'admin' ? 'Administrador' : 'Cliente'}
                </span>
            </td>
            <td>
                <button class="btn btn-sm btn-delete btn-sm-custom" onclick="eliminarUsuario(${usuario.id})">
                    <i class="bi bi-trash"></i> Eliminar
                </button>
            </td>
        </tr>
    `).join('');
}

document.getElementById('form-usuario').addEventListener('submit', function(e) {
    e.preventDefault();

    const nombre = document.getElementById('user-nombre').value.trim();
    const email = document.getElementById('user-email').value.trim();
    const username = document.getElementById('user-username').value.trim();
    const password = document.getElementById('user-password').value.trim();
    const telefono = document.getElementById('user-telefono').value.trim();
    const direccion = document.getElementById('user-direccion').value.trim();

    if (!nombre || !email || !username || !password || !telefono || !direccion) {
        alert('Por favor completa todos los campos.');
        return;
    }

    if (password.length < 6) {
        alert('La contraseña debe tener mínimo 6 caracteres.');
        return;
    }

    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

    // Verificar que el username no exista
    if (usuarios.some(u => u.username === username)) {
        alert('El usuario ya existe. Elige otro.');
        return;
    }

    const nuevoUsuario = {
        id: Date.now(),
        nombre,
        email,
        username,
        password,
        rol: 'client',
        telefono,
        direccion,
        fecha_registro: new Date().toLocaleString()
    };

    usuarios.push(nuevoUsuario);
    localStorage.setItem('usuarios', JSON.stringify(usuarios));

    alert('Usuario cliente creado correctamente.');
    document.getElementById('form-usuario').reset();
    cargarUsuarios();
    actualizarEstadisticas();
});

function eliminarUsuario(usuarioId) {
    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    const usuario = usuarios.find(u => u.id === usuarioId);

    if (usuario.rol === 'admin' && usuarios.filter(u => u.rol === 'admin').length === 1) {
        alert('No puedes eliminar el único administrador.');
        return;
    }

    if (!confirm(`¿Estás seguro de eliminar a ${usuario.nombre}?`)) return;

    const usuariosActualizados = usuarios.filter(u => u.id !== usuarioId);
    localStorage.setItem('usuarios', JSON.stringify(usuariosActualizados));
    cargarUsuarios();
    alert('Usuario eliminado correctamente.');
}

// ==================== PERFIL DE USUARIO ====================
function cargarPerfil() {
    const usuarioActual = JSON.parse(localStorage.getItem('usuarioActual'));
    
    document.getElementById('perfil-nombre').value = usuarioActual.nombre || '';
    document.getElementById('perfil-email').value = usuarioActual.email || '';
    document.getElementById('perfil-username').value = usuarioActual.username || '';
    document.getElementById('perfil-telefono').value = usuarioActual.telefono || '';
    document.getElementById('perfil-direccion').value = usuarioActual.direccion || '';
}

document.getElementById('btn-guardar-perfil').addEventListener('click', function() {
    const usuarioActual = JSON.parse(localStorage.getItem('usuarioActual'));
    
    const telefonoNuevo = document.getElementById('perfil-telefono').value.trim();
    const direccionNueva = document.getElementById('perfil-direccion').value.trim();

    if (!telefonoNuevo || !direccionNueva) {
        alert('Por favor completa los campos.');
        return;
    }

    usuarioActual.telefono = telefonoNuevo;
    usuarioActual.direccion = direccionNueva;

    // Actualizar en localStorage
    let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    const indice = usuarios.findIndex(u => u.id === usuarioActual.id);
    if (indice !== -1) {
        usuarios[indice] = usuarioActual;
        localStorage.setItem('usuarios', JSON.stringify(usuarios));
    }

    localStorage.setItem('usuarioActual', JSON.stringify(usuarioActual));
    alert('Perfil actualizado correctamente.');
});

// ==================== REPORTES ====================
function cargarReportes() {
    const productos = JSON.parse(localStorage.getItem('productos')) || [];
    const pedidos = JSON.parse(localStorage.getItem('pedidos')) || [];

    // Ventas por categoría
    const ventasPorCategoria = {};
    productos.forEach(producto => {
        if (!ventasPorCategoria[producto.categoria]) {
            ventasPorCategoria[producto.categoria] = 0;
        }
        ventasPorCategoria[producto.categoria]++;
    });

    let reporteCategorias = '<ul>';
    for (let categoria in ventasPorCategoria) {
        reporteCategorias += `<li>${categoria}: ${ventasPorCategoria[categoria]} productos</li>`;
    }
    reporteCategorias += '</ul>';
    document.getElementById('chart-categorias').innerHTML = reporteCategorias;

    // Métodos de pago utilizados
    const metodosPago = {};
    pedidos.forEach(pedido => {
        if (!metodosPago[pedido.metodoPago]) {
            metodosPago[pedido.metodoPago] = 0;
        }
        metodosPago[pedido.metodoPago]++;
    });

    let reportePagos = '<ul>';
    for (let metodo in metodosPago) {
        reportePagos += `<li>${metodo}: ${metodosPago[metodo]} transacciones</li>`;
    }
    reportePagos += '</ul>';
    document.getElementById('chart-pagos').innerHTML = reportePagos;

    // Resumen mensual
    const resumenMensual = `
        <p><strong>Total de Productos:</strong> ${productos.length}</p>
        <p><strong>Total de Pedidos:</strong> ${pedidos.length}</p>
        <p><strong>Ingresos Totales:</strong> ${formatearPrecio(pedidos.reduce((sum, p) => {
            return sum + parseFloat(p.total.replace(/\D/g, ''));
        }, 0))}</p>
    `;
    document.getElementById('chart-mensual').innerHTML = resumenMensual;
}

// ==================== CONFIGURAR EVENT LISTENERS ====================
function configurarEventListeners() {
    // Botón logout
    document.getElementById('btn-logout').addEventListener('click', function() {
        if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
            localStorage.removeItem('usuarioActual');
            window.location.href = './login.html';
        }
    });
}

// ==================== FUNCIONES AUXILIARES ====================
function formatearPrecio(precio) {
    if (typeof precio === 'string') {
        precio = parseFloat(precio.replace(/\D/g, ''));
    }
    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 0
    }).format(precio);
}
