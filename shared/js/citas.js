
document.addEventListener('DOMContentLoaded', () => {
    cargarSelectPacientes();
    cargarTablaCitas();

    // Formulario de agendamiento
    document.getElementById('formCita').addEventListener('submit', function(e) {
        e.preventDefault();

        const selectPac = document.getElementById('citaPaciente');
        const nuevaCita = {
            id: 'cita_' + Date.now(),
            paciente: selectPac.options[selectPac.selectedIndex].text,
            doctor: document.getElementById('citaDoctor').value,
            fecha: document.getElementById('citaFecha').value,
            hora: document.getElementById('citaHora').value,
            estado: 'pendiente'
        };

        const listaCitas = storage.get('citas') || [];
        
        // Validación básica de conflictos de horario para el mismo doctor
        const conflicto = listaCitas.some(c => c.doctor === nuevaCita.doctor && c.fecha === nuevaCita.fecha && c.hora === nuevaCita.hora && c.estado !== 'cancelada');
        
        if (conflicto) {
            alert('Conflicto: El médico seleccionado ya cuenta con una cita agendada en esa franja horaria.');
            return;
        }

        listaCitas.push(nuevaCita);
        storage.set('citas', listaCitas);
        window.cerrarModalCita();
        cargarTablaCitas();
        alert('Cita planificada exitosamente.');
    });
});

function cargarSelectPacientes() {
    const componente = document.getElementById('citaPaciente');
    if (!componente) return;
    const datos = storage.get('pacientes') || [];
    componente.innerHTML = '<option value="">Seleccione un paciente de la lista...</option>';
    
    datos.forEach(p => {
        componente.innerHTML += `<option value="${p.id}">${p.nombres} ${p.apellidos} - C.I. ${p.cedula}</option>`;
    });
}

function cargarTablaCitas() {
    const contenedor = document.getElementById('bodyCitas');
    if (!contenedor) return;
    const citas = storage.get('citas') || [];
    contenedor.innerHTML = '';

    citas.forEach(c => {
        let controlAcciones = '';
        if (c.estado === 'pendiente') {
            controlAcciones = `
                <button class="btn" style="background:#16a34a; padding:4px 8px; font-size:0.8rem;" onclick="cambiarEstadoCita('${c.id}', 'confirmada')">Confirmar</button>
                <button class="btn" style="background:#dc2626; padding:4px 8px; font-size:0.8rem;" onclick="cambiarEstadoCita('${c.id}', 'cancelada')">Cancelar</button>
            `;
        }
        controlAcciones += ` <button class="btn btn-secondary" onclick="eliminarCita('${c.id}')" style="padding:4px 8px; font-size:0.8rem;">Borrar</button>`;

        contenedor.innerHTML += `
            <tr>
                <td>${c.paciente}</td>
                <td>${c.doctor}</td>
                <td>${c.fecha}</td>
                <td>${c.hora}</td>
                <td><span class="badge badge-${c.estado}">${c.estado}</span></td>
                <td>${controlAcciones}</td>
            </tr>`;
    });
}

window.cambiarEstadoCita = function(id, estadoNuevo) {
    const listado = storage.get('citas') || [];
    const idx = listado.findIndex(c => c.id === id);
    if (idx > -1) {
        listado[idx].estado = estadoNuevo;
        storage.set('citas', listado);
        cargarTablaCitas();
    }
};

window.eliminarCita = function(id) {
    if (confirm('¿Desea remover esta cita médica por completo?')) {
        const listado = storage.get('citas') || [];
        const filtrado = listado.filter(c => c.id !== id);
        storage.set('citas', filtrado);
        cargarTablaCitas();
    }
};

window.abrirModalCita = function() {
    document.getElementById('formCita').reset();
    document.getElementById('modalCita').classList.add('active');
};

window.cerrarModalCita = function() {
    document.getElementById('modalCita').classList.remove('active');
};