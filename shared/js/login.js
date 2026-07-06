document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('formLogin');
    
    // Si ya está logueado, lo mandamos pa adentro de una
    if (sessionStorage.getItem('uleam_session')) {
        window.location.replace('index.html');
    }
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const usuario = document.getElementById('inputUsuario').value.trim();
        const password = document.getElementById('inputPassword').value;
        let valido = true;
        
        document.getElementById('errUsuario').style.display = 'none';
        document.getElementById('errPassword').style.display = 'none';
        document.getElementById('mensajeError').style.display = 'none';
        
        if (usuario.length < 3) {
            document.getElementById('errUsuario').style.display = 'block';
            valido = false;
        }
        
        if (password.length < 6) {
            document.getElementById('errPassword').style.display = 'block';
            valido = false;
        }
        
        if (!valido) return;
        
        const ok = auth.login(usuario, password);
        if (!ok) {
            document.getElementById('mensajeError').style.display = 'block';
        } else {
            // Guardamos el user si marcó la cajita
            if (document.getElementById('recordar').checked) {
                localStorage.setItem('uleam_last_user', usuario);
            } else {
                localStorage.removeItem('uleam_last_user');
            }
            window.location.replace('index.html');
        }
    });
    
    const lastUser = localStorage.getItem('uleam_last_user');
    if (lastUser) {
        document.getElementById('inputUsuario').value = lastUser;
        document.getElementById('recordar').checked = true;
    }
    
    document.getElementById('btnVerPass').addEventListener('click', function() {
        const input = document.getElementById('inputPassword');
        input.type = input.type === 'password' ? 'text' : 'password';
        this.textContent = input.type === 'password' ? '👁' : '🙈';
    });
});