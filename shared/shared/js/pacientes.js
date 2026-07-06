document.addEventListener('DOMContentLoaded', () => {
    cargarTablaPacientes();

    document.getElementById('fechaNacimiento').addEventListener('change', function() {
        const ok = validadores.validarFechaNacimiento(this.value);
        validadores.marcarCampo('fechaNacimiento', ok);
        validadores.mostrarError('err-fechaNacimiento', !ok, 'La fecha no puede ser futura');
        document.getElementById('edad').value = ok ? validadores.calcularEdad(this.value) + ' años' : '';
    });

    const actualizarIMC = () => {
        const p = parseFloat(document.getElementById('peso').value);
        const a = parseFloat(document.getElementById('altura').value);
        document.getElementById('imc').value = (!isNaN(p) && !isNaN(a) && a > 0) ? validadores.calcularIMC(p, a) : '';
    };
    document.getElementById('peso').addEventListener('input', actualizarIMC);
    document.getElementById('altura').addEventListener('input', actualizarIMC);

    document.getElementById('tieneSeguros').addEventListener('change', function() {
        document.getElementById('camposSeguros').style.display = this.checked ? 'grid' : 'none';
    });

    // Validaciones onBlur
    document.getElementById('cedula').addEventListener('blur', function() {
        const ok = validadores.validarCedulaEcuador(this.value);
        validadores.marcarCampo('cedula', ok);
        validadores.mostrarError('err-cedula', !ok, 'Cédula inválida');
    });
    document.getElementById('nombres').addEventListener('blur', function() {
        const ok = validadores.validarNombre(this.value);
        validadores.marcarCampo('nombres', ok);
        validadores.mostrarError('err-nombres', !ok, 'Mínimo 3 letras');
    });
    document.getElementById('apellidos').addEventListener('blur', function() {
        const ok = validadores.validarNombre(this.value);
        validadores.marcarCampo('apellidos', ok);
        validadores.mostrarError('err-apellidos', !ok, 'Mínimo 3 letras');
    });
    document.getElementById('telCelular').addEventListener('blur', function() {
        const ok = validadores.validarTelefono(this.value);
        validadores.marcarCampo('telCelular', ok);
        validadores.mostrarError('err-telCelular', !ok, 'Formato: 09XXXXXXXX');
    });
    document.getElementById('email').addEventListener('blur', function() {
        const ok = validadores.validarEmail(this.value);
        validadores.marcarCampo('email', ok);
        validadores.mostrarError('err-email', !ok, 'Correo inválido');
    });

    document.getElementById('buscadorPacientes').addEventListener('input', function() {
        const termino = this.value.toLowerCase();
        document.querySelectorAll('#bodyPacientes tr').forEach(fila => {
            fila.style.display = fila.textContent.toLowerCase().includes(termino) ? '' : 'none';
        });
    });

    document.getElementById('formPaciente').addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (document.querySelectorAll('.form-control.error').length > 0) {
            alert('Por favor, corrija los campos marcados en rojo.'); return;
        }

        const nuevoPaciente = {
            id: document.getElementById('cedula').value,
            cedula: document.getElementById('cedula').value,
            nombres: document.getElementById('nombres').value,
            apellidos: document.getElementById('apellidos').value,
            edad: document.getElementById('edad').value,
            telCelular: document.getElementById('telCelular').value,
            email: document.getElementById('email').value,
            fechaRegistro: new Date().toISOString().split('T')[0]
        };

        const lista = storage.get('pacientes') || [];
        const posicion = lista.findIndex(p => p.id === nuevoPaciente.id);

        if (posicion > -1) {
            lista[posicion] = nuevoPaciente; // Actualiza si ya existe
        } else {
            lista.push(nuevoPaciente); // Crea si es nuevo
        }

        storage.set('pacientes', lista);
        this.reset();
        window.limpiarFormulario();
        window.toggleVista('lista');
        cargarTablaPacientes();
        alert('Datos del paciente guardados con éxito.');
    });
});

window.toggleVista = function(destino) {
    document.getElementById('vistaListaPacientes').style.display = destino === 'lista' ? 'block' : 'none';
    document.getElementById('vistaFormularioPaciente').style.display = destino === 'formulario' ? 'block' : 'none';
    if(destino === 'lista') window.limpiarFormulario();
};

window.limpiarFormulario = function() {
    document.getElementById('formPaciente').reset();
    document.querySelectorAll('.form-control').forEach(el => el.classList.remove('valid', 'error'));
    document.querySelectorAll('.error-msg').forEach(el => el.style.display = 'none');
    document.getElementById('edad').value = '';
    document.getElementById('imc').value = '';
    document.getElementById('camposSeguros').style.display = 'none';
};

window.editarPaciente = function(id) {
    const lista = storage.get('pacientes') || [];
    const paciente = lista.find(p => p.id === id);
    
    if(paciente) {
        document.getElementById('cedula').value = paciente.cedula;
        document.getElementById('nombres').value = paciente.nombres;
        document.getElementById('apellidos').value = paciente.apellidos;
        document.getElementById('edad').value = paciente.edad;
        document.getElementById('telCelular').value = paciente.telCelular;
        document.getElementById('email').value = paciente.email;
        
        // Disparamos las validaciones para que se pinten de verde
        document.getElementById('cedula').dispatchEvent(new Event('blur'));
        
        window.toggleVista('formulario');
    }
};

window.eliminarPaciente = function(id) {
    if (confirm('¿Está seguro de eliminar permanentemente a este paciente?')) {
        storage.removeItem('pacientes', id);
        cargarTablaPacientes();
    }
};

function cargarTablaPacientes() {
    const contenedor = document.getElementById('bodyPacientes');
    const lista = storage.get('pacientes') || [];
    contenedor.innerHTML = '';

    document.getElementById('sinPacientes').style.display = lista.length ? 'none' : 'block';

    lista.forEach(p => {
        const fila = document.createElement('tr');
        fila.innerHTML = `
            <td>${p.cedula}</td>
            <td><strong>${p.nombres} ${p.apellidos}</strong></td>
            <td>${p.edad}</td>
            <td>${p.telCelular}</td>
            <td>${p.email}</td>
            <td style="display: flex; gap: 5px;">
                <button class="btn btn-secondary" onclick="editarPaciente('${p.id}')" style="background:#3b82f6; color:#fff; padding:5px 10px; font-size:0.85rem;">Editar</button>
                <button class="btn btn-secondary" onclick="eliminarPaciente('${p.id}')" style="background:#fee2e2; color:#dc2626; padding:5px 10px; font-size:0.85rem;">Eliminar</button>
            </td>
        `;
        contenedor.appendChild(fila);
    });
}