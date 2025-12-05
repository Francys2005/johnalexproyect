// Sistema de autenticación con admin por defecto
class AuthSystem {
    constructor() {
        this.initializeStorage();
    }

    initializeStorage() {
        // Inicializar admin por defecto si no existe
        if (!localStorage.getItem('usuarios')) {
            const adminUser = {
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
            const usuarios = [adminUser];
            localStorage.setItem('usuarios', JSON.stringify(usuarios));
        }

        // Inicializar productos de ejemplo
        if (!localStorage.getItem('productos')) {
            localStorage.setItem('productos', JSON.stringify([]));
        }

        // Inicializar pedidos
        if (!localStorage.getItem('pedidos')) {
            localStorage.setItem('pedidos', JSON.stringify([]));
        }
    }

    // Registrar nuevo usuario (solo clientes desde index.html)
    registrar(datos) {
        const usuarios = JSON.parse(localStorage.getItem('usuarios'));
        
        // Validar que el usuario no exista
        if (usuarios.some(u => u.username === datos.username)) {
            return { success: false, message: 'El usuario ya existe' };
        }

        if (usuarios.some(u => u.email === datos.email)) {
            return { success: false, message: 'El email ya está registrado' };
        }

        // Crear nuevo usuario cliente
        const nuevoUsuario = {
            id: Date.now(),
            nombre: datos.nombre || '',
            email: datos.email || '',
            username: datos.username || '',
            password: datos.password || '',
            rol: 'client',
            telefono: datos.telefono || '',
            direccion: datos.direccion || '',
            ciudad: datos.ciudad || '',
            codigoPostal: datos.codigoPostal || '',
            fecha_registro: new Date().toLocaleString()
        };

        usuarios.push(nuevoUsuario);
        localStorage.setItem('usuarios', JSON.stringify(usuarios));

        // Hacer login automático después del registro
        localStorage.setItem('usuarioActual', JSON.stringify(nuevoUsuario));

        return { success: true, message: 'Registro exitoso. Bienvenido!', usuario: nuevoUsuario };
    }

    // Registrar cliente rápido al pagar (si no existe)
    registroRapidoPago(datos) {
        const usuarios = JSON.parse(localStorage.getItem('usuarios'));
        
        // Verificar si el email ya existe
        const usuarioExistente = usuarios.find(u => u.email === datos.email);
        
        if (usuarioExistente) {
            // Si existe, simplemente hacer login
            localStorage.setItem('usuarioActual', JSON.stringify(usuarioExistente));
            return { success: true, message: 'Bienvenido de vuelta!', usuario: usuarioExistente, esNuevo: false };
        }

        // Crear usuario nuevo automáticamente
        const nuevoUsuario = {
            id: Date.now(),
            nombre: datos.nombre || '',
            email: datos.email || '',
            username: datos.email.split('@')[0] + '_' + Math.random().toString(36).substr(2, 9),
            password: Math.random().toString(36).substr(2, 9), // Contraseña aleatoria
            rol: 'client',
            telefono: datos.telefono || '',
            direccion: datos.direccion || '',
            ciudad: datos.ciudad || '',
            codigoPostal: datos.codigoPostal || '',
            fecha_registro: new Date().toLocaleString()
        };

        usuarios.push(nuevoUsuario);
        localStorage.setItem('usuarios', JSON.stringify(usuarios));
        localStorage.setItem('usuarioActual', JSON.stringify(nuevoUsuario));

        return { success: true, message: 'Cuenta creada automáticamente!', usuario: nuevoUsuario, esNuevo: true };
    }

    // Iniciar sesión
    login(username, password) {
        const usuarios = JSON.parse(localStorage.getItem('usuarios'));
        const usuarioEncontrado = usuarios.find(u => u.username === username);

        if (!usuarioEncontrado) {
            return { success: false, message: 'Usuario no encontrado' };
        }

        if (usuarioEncontrado.password !== password) {
            return { success: false, message: 'Contraseña incorrecta' };
        }

        // Guardar usuario actual
        localStorage.setItem('usuarioActual', JSON.stringify(usuarioEncontrado));
        
        return { success: true, message: 'Login exitoso', usuario: usuarioEncontrado };
    }

    // Cerrar sesión
    logout() {
        localStorage.removeItem('usuarioActual');
        return { success: true, message: 'Sesión cerrada' };
    }

    // Obtener usuario actual
    getUsuarioActual() {
        const usuario = localStorage.getItem('usuarioActual');
        return usuario ? JSON.parse(usuario) : null;
    }

    // Alias para getSesionActiva (para compatibilidad con dashboard.html)
    getSesionActiva() {
        return this.getUsuarioActual();
    }

    // Verificar si está autenticado
    estaAutenticado() {
        return this.getUsuarioActual() !== null;
    }

    // Verificar si es administrador
    esAdmin() {
        const usuario = this.getUsuarioActual();
        return usuario && usuario.rol === 'admin';
    }

    // Obtener todos los usuarios
    obtenerUsuarios() {
        return JSON.parse(localStorage.getItem('usuarios')) || [];
    }

    // Agregar producto
    agregarProducto(producto) {
        const productos = JSON.parse(localStorage.getItem('productos')) || [];
        const nuevoProducto = {
            id: Math.max(0, ...productos.map(p => p.id)) + 1,
            ...producto,
            fechaCreacion: new Date().toLocaleDateString()
        };
        productos.push(nuevoProducto);
        localStorage.setItem('productos', JSON.stringify(productos));
        return { success: true, producto: nuevoProducto };
    }

    // Obtener todos los productos
    obtenerProductos() {
        return JSON.parse(localStorage.getItem('productos')) || [];
    }

    // Actualizar producto
    actualizarProducto(id, datos) {
        const productos = JSON.parse(localStorage.getItem('productos')) || [];
        const index = productos.findIndex(p => p.id === id);
        
        if (index === -1) {
            return { success: false, message: 'Producto no encontrado' };
        }

        productos[index] = { ...productos[index], ...datos };
        localStorage.setItem('productos', JSON.stringify(productos));
        return { success: true, producto: productos[index] };
    }

    // Eliminar producto
    eliminarProducto(id) {
        const productos = JSON.parse(localStorage.getItem('productos')) || [];
        const filtered = productos.filter(p => p.id !== id);
        localStorage.setItem('productos', JSON.stringify(filtered));
        return { success: true };
    }
}

// Crear instancia global
const auth = new AuthSystem();
