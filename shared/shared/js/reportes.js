document.addEventListener('DOMContentLoaded', () => {
    const pacientes = storage.get('pacientes') || [];
    const citas = storage.get('citas') || [];
    
    document.getElementById('totalPacientes').textContent = pacientes.length;
    document.getElementById('totalCitas').textContent = citas.length;

    // Conteo básico para el pastel de estados
    let pendiente = 0, confirmada = 0, cancelada = 0;
    citas.forEach(c => {
        if(c.estado === 'pendiente') pendiente++;
        else if(c.estado === 'confirmada') confirmada++;
        else if(c.estado === 'cancelada') cancelada++;
    });

    // Gráfico simple de Barras (simulado últimos meses)
    new Chart(document.getElementById('graficoBarras'), {
        type: 'bar',
        data: {
            labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May'],
            datasets: [{
                label: 'Citas Registradas',
                data: [0, 0, 0, 0, citas.length], // Poniendo la data en el mes actual para la demo
                backgroundColor: '#e61937'
            }]
        }
    });

    // Gráfico de Dona para estados
    new Chart(document.getElementById('graficoDona'), {
        type: 'doughnut',
        data: {
            labels: ['Pendientes', 'Confirmadas', 'Canceladas'],
            datasets: [{
                data: [pendiente, confirmada, cancelada],
                backgroundColor: ['#fbbf24', '#22c55e', '#ef4444']
            }]
        }
    });
});