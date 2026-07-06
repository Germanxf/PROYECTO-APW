// Funciones utilitarias y validadores

const validadores = {
    validarTexto: function(texto, min, max) {
        if (min === undefined) min = 3;
        if (max === undefined) max = 200;
        if (!texto) return false;
        const len = texto.trim().length;
        return len >= min && len <= max;
    },

    validarNombre: function(nombre) {
        if (!nombre) return false;
        const regex = /^[a-záéíóúñüA-ZÁÉÍÓÚÑÜ\s']+$/;
        return this.validarTexto(nombre, 3, 100) && regex.test(nombre.trim());
    },

    validarCedulaEcuador: function(cedula) {
        if (!/^\d{10}$/.test(cedula)) return false;
        const provincia = parseInt(cedula.substring(0, 2));
        if (provincia < 1 || provincia > 24) return false;
        const tercerDigito = parseInt(cedula[2]);
        if (tercerDigito >= 6) return false;
        const coeficientes = [2, 1, 2, 1, 2, 1, 2, 1, 2];
        let suma = 0;
        for (let i = 0; i < 9; i++) {
            let valor = parseInt(cedula[i]) * coeficientes[i];
            if (valor >= 10) valor -= 9;
            suma += valor;
        }
        const digitoVerificador = parseInt(cedula[9]);
        const residuo = suma % 10;
        const resultado = residuo === 0 ? 0 : 10 - residuo;
        return resultado === digitoVerificador;
    },

    validarEmail: function(email) {
        if (!email) return false;
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    },

    validarTelefono: function(tel) {
        if (!tel) return false;
        const regex = /^09[0-9]{8}$/;
        return regex.test(tel);
    },

    validarTelefonoFijo: function(tel) {
        if (!tel || tel.trim() === '') return true;
        const regex = /^0[2-7][0-9]{6,7}$/;
        return regex.test(tel);
    },

    validarFechaNacimiento: function(fecha) {
        if (!fecha) return false;
        const d = new Date(fecha + 'T00:00:00');
        const hoy = new Date();
        hoy.setHours(23, 59, 59);
        return d instanceof Date && !isNaN(d) && d < hoy;
    },

    calcularEdad: function(fechaNac) {
        if (!fechaNac) return 0;
        const nacimiento = new Date(fechaNac + 'T00:00:00');
        const hoy = new Date();
        let edad = hoy.getFullYear() - nacimiento.getFullYear();
        const m = hoy.getMonth() - nacimiento.getMonth();
        if (m < 0 || (m === 0 && hoy.getDate() < nacimiento.getDate())) edad--;
        return edad;
    },

    validarPresionArterial: function(presion) {
        if (!presion || presion.trim() === '') return true;
        const regex = /^(\d{2,3})\/(\d{2,3})$/;
        const match = presion.match(regex);
        if (!match) return false;
        const sis = parseInt(match[1]);
        const dia = parseInt(match[2]);
        return sis >= 60 && sis <= 250 && dia >= 40 && dia <= 150;
    },

    validarTemperatura: function(temp) {
        if (!temp || temp === '') return true;
        const n = parseFloat(temp);
        return !isNaN(n) && n >= 35.0 && n <= 42.0;
    },

    validarPeso: function(peso) {
        if (!peso || peso === '') return true;
        const n = parseFloat(peso);
        return !isNaN(n) && n >= 1 && n <= 350;
    },

    validarAltura: function(altura) {
        if (!altura || altura === '') return true;
        const n = parseInt(altura);
        return !isNaN(n) && n >= 40 && n <= 260;
    },

    calcularIMC: function(peso, alturaCm) {
        if (!peso || !alturaCm || isNaN(peso) || isNaN(alturaCm) || alturaCm === 0) return '';
        const alturaM = alturaCm / 100;
        return (peso / (alturaM * alturaM)).toFixed(1);
    },

    clasificarIMC: function(imc) {
        const v = parseFloat(imc);
        if (isNaN(v)) return '';
        if (v < 18.5) return 'Bajo peso';
        if (v < 25) return 'Normal';
        if (v < 30) return 'Sobrepeso';
        return 'Obesidad';
    },

    mostrarError: function(id, mostrar, mensaje) {
        const el = document.getElementById(id);
        if (el) {
            el.style.display = mostrar ? 'block' : 'none';
            if (mensaje) el.textContent = mensaje;
        }
    },

    marcarCampo: function(inputId, valido) {
        const input = document.getElementById(inputId);
        if (input) {
            input.classList.toggle('error', !valido);
            input.classList.toggle('valid', valido);
        }
    },

    limpiarMarcas: function() {
        document.querySelectorAll('.form-control').forEach(function(el) {
            el.classList.remove('error', 'valid');
        });
        document.querySelectorAll('.error-msg').forEach(function(el) {
            el.style.display = 'none';
        });
    }
};

// ========================
// Sistema de notificaciones Toast
// ========================
const toast = {
    show: function(mensaje, tipo, duracion) {
        if (tipo === undefined) tipo = 'success';
        if (duracion === undefined) duracion = 3200;

        let container = document.getElementById('toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'toast-container';
            document.body.appendChild(container);
        }

        const iconos = { success: '', error: '', warning: '', info: '' };
        const el = document.createElement('div');
        el.className = 'toast ' + tipo;
        el.innerHTML = '<span>' + (iconos[tipo] || 'ℹ️') + '</span><span>' + mensaje + '</span>';
        container.appendChild(el);

        setTimeout(function() {
            el.classList.add('removing');
            setTimeout(function() { if (el.parentNode) el.parentNode.removeChild(el); }, 350);
        }, duracion);
    },
    success: function(msg) { this.show(msg, 'success'); },
    error: function(msg) { this.show(msg, 'error', 4500); },
    warning: function(msg) { this.show(msg, 'warning'); },
    info: function(msg) { this.show(msg, 'info'); }
};