// js/pacientes.js
// Lógica principal para la vista de gestión de pacientes

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formPaciente');

    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault(); // Evitamos que la página se recargue de golpe

            // Sacamos los datos del DOM
            const nombre = document.getElementById('nombre').value;
            const edad = document.getElementById('edad').value;
            const telefono = document.getElementById('telefono').value;
            const email = document.getElementById('email').value;

            // Tiramos las validaciones usando nuestros helpers
            const isNombreOk = validadores.validarTexto(nombre);
            const isEdadOk = validadores.validarEdad(edad);
            const isTelOk = validadores.validarTelefono(telefono);

            // Mostramos los mensajes rojos si algo se ingresó mal
            validadores.mostrarError('err-nombre', !isNombreOk);
            validadores.mostrarError('err-edad', !isEdadOk);
            validadores.mostrarError('err-telefono', !isTelOk);

            // Si todo pasa limpio, guardamos
            if (isNombreOk && isEdadOk && isTelOk) {
                const nuevoPaciente = { id: Date.now(), nombre, edad, telefono, email };

                // Usamos nuestro wrapper de storage para guardar en el local
                const pacientes = storage.get('pacientes') || [];
                pacientes.push(nuevoPaciente);
                storage.set('pacientes', pacientes);

                alert('Paciente registrado sin problema.');
                form.reset(); 
                // Acá a futuro podemos llamar a una función que recargue la tabla de abajo
            }
        });
    }
});