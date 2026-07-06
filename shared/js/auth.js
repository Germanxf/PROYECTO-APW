// Sistema de autenticación del Policlínico ULEAM
// Credenciales: admin / admin123 | medico / medico123 | enfermeria / enfermeria123

// =====================================================
//  TABLA DE PERMISOS POR ROL
//  Cada permiso es true = permitido, false = denegado
// =====================================================
const PERMISOS = {
    'Administrador': {
        pacientes_ver:      true,
        pacientes_crear:    true,
        pacientes_editar:   true,
        pacientes_eliminar: true,
        historial_ver:      true,
        historial_crear:    true,
        historial_editar:   false,   // nadie puede editar consultas ya guardadas
        citas_ver:          true,
        citas_crear:        true,
        citas_cancelar:     true,
        reportes_ver:       true
    },
    'Médico': {
        pacientes_ver:      true,
        pacientes_crear:    false,
        pacientes_editar:   false,
        pacientes_eliminar: false,
        historial_ver:      true,
        historial_crear:    true,
        historial_editar:   false,
        citas_ver:          true,
        citas_crear:        false,
        citas_cancelar:     false,
        reportes_ver:       true
    },
    'Enfermería': {
        pacientes_ver:      true,
        pacientes_crear:    true,
        pacientes_editar:   true,
        pacientes_eliminar: false,
        historial_ver:      true,
        historial_crear:    false,
        historial_editar:   false,
        citas_ver:          true,
        citas_crear:        true,
        citas_cancelar:     true,
        reportes_ver:       false
    }
};

const auth = {
    login: function(user, pass) {
        const usuarios = [
            { usuario: 'admin', password: 'admin123', rol: 'Administrador', nombre: 'Administrador' },
            { usuario: 'medico', password: 'medico123', rol: 'Médico', nombre: 'Dr. Ramírez' },
            { usuario: 'enfermeria', password: 'enfermeria123', rol: 'Enfermería', nombre: 'Enf. Torres' }
        ];
        const found = usuarios.find(u => u.usuario === user && u.password === pass);
        if (found) {
            const sessionData = {
                user: found.usuario,
                role: found.rol,
                nombre: found.nombre,
                loginTime: Date.now()
            };
            sessionStorage.setItem('uleam_session', JSON.stringify(sessionData));
            return true;
        }
        return false;
    },

    logout: function() {
        sessionStorage.removeItem('uleam_session');
        window.location.replace('login.html');
    },

    getSession: function() {
        const s = sessionStorage.getItem('uleam_session');
        return s ? JSON.parse(s) : null;
    },

    checkSession: function() {
        const session = this.getSession();
        if (!session) {
            window.location.replace('login.html');
            return null;
        }
        return session;
    },

    getNombreUsuario: function() {
        const s = this.getSession();
        return s ? s.nombre : 'Usuario';
    },

    getIniciales: function() {
        const nombre = this.getNombreUsuario();
        return nombre.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    },

    getRol: function() {
        const s = this.getSession();
        return s ? s.role : null;
    },

    // Verifica si el usuario actual tiene un permiso
    can: function(permiso) {
        const rol = this.getRol();
        if (!rol || !PERMISOS[rol]) return false;
        return PERMISOS[rol][permiso] === true;
    },

    // Aplica permisos visuales en la pagina actual.
    // Oculta elementos con data-permiso="nombre_permiso" si no tiene ese permiso
    applyPermissions: function() {
        document.querySelectorAll('[data-permiso]').forEach(function(el) {
            const permiso = el.getAttribute('data-permiso');
            if (!auth.can(permiso)) {
                el.style.display = 'none';
            }
        });
    }
};

// Verificar sesión automáticamente en páginas que no sean login
document.addEventListener('DOMContentLoaded', function() {
    const pagina = window.location.pathname;
    if (!pagina.includes('login.html')) {
        const session = auth.checkSession();
        if (session) {
            // Actualizar nombre de usuario en topbar
            const elNombre = document.getElementById('topbarNombre');
            const elRol = document.getElementById('topbarRol');
            const elIniciales = document.getElementById('topbarIniciales');
            if (elNombre) elNombre.textContent = session.nombre;
            if (elRol) elRol.textContent = session.role;
            if (elIniciales) elIniciales.textContent = auth.getIniciales();
            // Aplicar permisos visuales
            auth.applyPermissions();
        }
    }
});