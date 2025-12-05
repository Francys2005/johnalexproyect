// Controlador integrado con el sistema de autenticación
// Este archivo ahora trabaja en conjunto con auth.js

// Verificar si el usuario está autenticado en páginas protegidas
function verificarAutenticacion() {
    const sesion = auth.getSesionActiva();
    if (!sesion) {
        // Redirigir al login si no está autenticado
        // (Opcional: solo para páginas que lo requieran)
    }
    return sesion;
}

// Actualizar UI si el usuario está logueado (para index.html)
document.addEventListener('DOMContentLoaded', function() {
    const sesion = auth.getSesionActiva();
    
    // Aquí puedes agregar cambios en la UI de index.html
    // Por ejemplo, mostrar el nombre del usuario, cambiar botones, etc.
    
    if (sesion) {
        console.log('Usuario autenticado:', sesion.nombres);
        // Puedes modificar el navbar para mostrar opciones de usuario
    }
});

// Función para cerrar sesión desde cualquier página
function cerrarSesionGlobal() {
    auth.logout();
    window.location.href = './login.html';
}
