let pacienteSeleccionado = null;

document.addEventListener('DOMContentLoaded', () => {
    cargarListaPacientes();

    document.getElementById('busquedaHistorial').addEventListener('input', function() {
        const term = this.value.toLowerCase();
        document.querySelectorAll('#listaPacientesHistorial tr').forEach(fila => {
            fila.style.display = fila.textContent.toLowerCase().includes(term) ? '' : 'none';
        });
    });

    // Guardar consulta
    document.getElementById('formConsulta').addEventListener('submit', function(e) {
        e.preventDefault();
        const nuevaConsulta = {
            id: Date.now().toString(),
            idPaciente: pacienteSeleccionado.id,
            fecha: document.getElementById('consFecha').value,
            doctor: document.getElementById('consDoctor').value,
            sintomas: document.getElementById('consSintomas').value,
            presion: document.getElementById('consPresion').value,
            temp: document.getElementById('consTemp').value,
            peso: document.getElementById('consPeso').value,
            diagnostico: document.getElementById('consDiagnostico').value,
            tratamiento: document.getElementById('consTratamiento').value
        };

        const consultas = storage.get('consultas') || [];
        consultas.push(nuevaConsulta);
        storage.set('consultas', consultas);

        cerrarModalConsulta();
        cargarConsultasPaciente();
        alert('Consulta registrada.');
    });
});

function cargarListaPacientes() {
    const tbody = document.getElementById('listaPacientesHistorial');
    const pacientes = storage.get('pacientes') || [];
    tbody.innerHTML = '';
    
    pacientes.forEach(p => {
        tbody.innerHTML += `
            <tr>
                <td>${p.cedula}</td>
                <td>${p.nombres} ${p.apellidos}</td>
                <td><button class="btn btn-secondary" onclick="verHistorial('${p.id}')">Ver Historial</button></td>
            </tr>`;
    });
}

window.verHistorial = function(idPaciente) {
    const pacientes = storage.get('pacientes') || [];
    pacienteSeleccionado = pacientes.find(p => p.id === idPaciente);
    
    if(pacienteSeleccionado) {
        document.getElementById('nombrePacienteLabel').textContent = `${pacienteSeleccionado.nombres} ${pacienteSeleccionado.apellidos}`;
        document.getElementById('cedulaPacienteLabel').textContent = pacienteSeleccionado.cedula;
        document.getElementById('edadPacienteLabel').textContent = pacienteSeleccionado.edad;
        
        document.getElementById('selectorPaciente').style.display = 'none';
        document.getElementById('vistaHistorialDetalle').style.display = 'block';
        cargarConsultasPaciente();
    }
};

window.volverSelector = function() {
    pacienteSeleccionado = null;
    document.getElementById('selectorPaciente').style.display = 'block';
    document.getElementById('vistaHistorialDetalle').style.display = 'none';
};

function cargarConsultasPaciente() {
    const contenedor = document.getElementById('contenedorConsultas');
    const consultas = storage.get('consultas') || [];
    const delPaciente = consultas.filter(c => c.idPaciente === pacienteSeleccionado.id).sort((a,b) => new Date(b.fecha) - new Date(a.fecha));
    
    contenedor.innerHTML = delPaciente.length === 0 ? '<p style="color:#999">No hay consultas registradas.</p>' : '';
    
    delPaciente.forEach(c => {
        contenedor.innerHTML += `
            <div class="card" style="border-left: 4px solid var(--primary);">
                <div style="display: flex; justify-content: space-between; border-bottom: 1px solid #eee; padding-bottom: 10px; margin-bottom: 15px;">
                    <span style="font-weight: bold; color: var(--primary);">${c.fecha}</span>
                    <span>Atendido por: ${c.doctor}</span>
                </div>
                <div style="display: flex; gap: 30px; margin-bottom: 15px; font-size: 0.9rem;">
                    <div><span style="color: #666;">Presión:</span> ${c.presion || 'N/A'}</div>
                    <div><span style="color: #666;">Temp:</span> ${c.temp ? c.temp+'°C' : 'N/A'}</div>
                    <div><span style="color: #666;">Peso:</span> ${c.peso ? c.peso+'kg' : 'N/A'}</div>
                </div>
                <div style="background-color: #f9f9f9; padding: 10px; border-radius: 4px;">
                    <p><strong>Diagnóstico:</strong> ${c.diagnostico}</p>
                    <p style="margin-top: 5px;"><strong>Tratamiento:</strong> ${c.tratamiento}</p>
                </div>
            </div>`;
    });
}

window.abrirModalConsulta = function() {
    document.getElementById('formConsulta').reset();
    document.getElementById('consFecha').valueAsDate = new Date();
    document.getElementById('modalConsulta').classList.add('active');
};
window.cerrarModalConsulta = function() { document.getElementById('modalConsulta').classList.remove('active'); };