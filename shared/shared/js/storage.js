const storage = {
    set: function(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { console.error('storage.set error:', e); return false; }
    },
    get: function(key) {
        try { const item = localStorage.getItem(key); return item ? JSON.parse(item) : null; } catch (e) { return null; }
    },
    remove: function(key) { localStorage.removeItem(key); },
    removeItem: function(coleccion, id) {
        const arr = this.get(coleccion) || [];
        const filtered = arr.filter(function(item) { return item.id !== id; });
        this.set(coleccion, filtered);
        return filtered;
    }
};

// =====================================================
// SEEDER v4 — datos demo del Policlínico ULEAM
// Cambia SEED_VERSION para forzar re-inyección
// =====================================================
(function seedData() {
    const SEED_VERSION = 'v5';
    if (localStorage.getItem('uleam_seed') === SEED_VERSION) return;

    // Limpiar todo para re-inyectar limpio
    localStorage.removeItem('pacientes');
    localStorage.removeItem('citas');
    localStorage.removeItem('consultas');

    const nombres     = ["Carlos Luis","Ana María","José Alejandro","María Elena","Luis Fernando","Diana Carolina","Jorge Vicente","Laura Beatriz","Pedro Javier","Sandra Elizabeth","Miguel Ángel","Patricia Alexandra","Gabriel Omar","Verónica Janet","Christian David","Martha Cecilia","Juan Carlos","Silvia Patricia","Ricardo Andrés","Elena del Rocío"];
    const apellidos   = ["Delgado Macías","Anchundia Lucas","Cevallos Mero","Holguín Barreiro","Párraga Solórzano","Mendoza Castro","Véliz Intriago","Bailón Chavez","Chinga Pincay","Quijije López","Zambrano Moreira","Alvia Rivera","García Arteaga","Burgos Benítez","Palacios Muñoz","Saltos Villavicencio","Frías Alvarado","Mero Giler","Rodríguez Vélez","Pico Monserrate"];
    const generos     = ["Masculino","Femenino","Masculino","Femenino","Masculino","Femenino","Masculino","Femenino","Masculino","Femenino","Masculino","Femenino","Masculino","Femenino","Masculino","Femenino","Masculino","Femenino","Masculino","Femenino"];
    const sangres     = ["O+","A+","B+","O-","AB+","O+","A+","B-","O+","A-","B+","O+","AB-","O+","A+","B+","O-","AB+","A+","O+"];
    const estados_c   = ["Soltero/a","Casado/a","Soltero/a","Divorciado/a","Casado/a","Soltero/a","Viudo/a","Casado/a","Soltero/a","Casado/a","Soltero/a","Casado/a","Divorciado/a","Casado/a","Soltero/a","Casado/a","Soltero/a","Casado/a","Soltero/a","Casado/a"];
    const ocupaciones = ["Docente","Estudiante","Comerciante","Enfermera","Ingeniero","Abogada","Contador","Médica","Agricultor","Secretaria","Electricista","Ama de casa","Periodista","Psicóloga","Informático","Cocinera","Economista","Farmacéutica","Mecánico","Diseñadora"];
    const doctores    = ["Dr. Ramírez","Dra. Torres","Dr. Salazar","Dra. Mendoza"];
    const alergias    = ["Ninguna","Penicilina","Polvo ambiental","Ninguna","Látex","Ninguna","Ibuprofeno","Ninguna","Aspirina","Ninguna","Polen","Ninguna","Penicilina","Ninguna","Sulfamidas","Ninguna","Mariscos","Ninguna","Látex","Ninguna"];
    const lugaresNac  = ["Manta, Ecuador","Portoviejo, Ecuador","Guayaquil, Ecuador","Quito, Ecuador","Manta, Ecuador","Rocafuerte, Ecuador","Jipijapa, Ecuador","Montecristi, Ecuador","Manta, Ecuador","Sucre, Ecuador","Chone, Ecuador","Manta, Ecuador","Portoviejo, Ecuador","Guayaquil, Ecuador","Manta, Ecuador","El Carmen, Ecuador","Pedernales, Ecuador","Manta, Ecuador","Quito, Ecuador","Portoviejo, Ecuador"];
    const sectores    = ["Manta Centro","Los Esteros","Tarqui","San Mateo","Manta Centro","Las Piñas","Barrio Nuevo","El Pedral","Ciudadela España","Jocay","Los Esteros","Manta Centro","Tarqui","Barrio El Pino","Ciudadela Las Orquídeas","San Mateo","Los Esteros","Manta Centro","Ciudadela España","Tarqui"];
    const calles      = ["Av. Universitaria y Calle 18","Calle 14 y Av. 4, No. 204","Av. Flavio Alfaro 322 y Calle 9","Calle 20 y Av. 8, Edif. Coral","Av. Malecón 215 y Calle 3","Calle 10 y Av. 2, No. 108","Av. Circunvalación 88 y Calle 22","Calle 7 y Av. 5, No. 450","Av. 4 de Noviembre 450 y Calle 11","Calle 23 y Av. 9, No. 36","Av. Eloy Alfaro 173 y Calle 16","Calle 12 y Av. 3, No. 91","Av. Universitaria 560 y Calle 20","Calle 18 y Av. 6, No. 117","Av. Malecón 89 y Calle 1","Calle 9 y Av. 1, No. 230","Av. Circunvalación 241 y Calle 28","Calle 15 y Av. 7, No. 74","Av. Flavio Alfaro 670 y Calle 12","Calle 11 y Av. 4, No. 305"];
    const referencias = ["Frente al parque central, casa azul","Junto a la farmacia Cruz Azul","A 100m del Hospital General","Detrás de la iglesia San Pedro","Cerca del mercado artesanal","Al lado del colegio 5 de Junio","Frente a la gasolinera Primax","Junto al centro comercial Bahía","Cerca de la playa Murciélago","Detrás del estadio Jocay","Al lado del banco Pichincha","Frente al parque infantil","Cerca de la ULEAM campus Manta","Junto al supermercado TIA","A 50m de la clínica San Francisco","Detrás de la iglesia San José","Frente a la escuela 5 de Junio","Junto a la ferretería Construcciones","Cerca del parque lineal","Al lado del consultorio médico IESS"];
    const medicamentos_arr = ["Ninguno","Losartán 50mg c/24h","Ninguno","Metformina 850mg c/12h","Ibuprofeno 400mg (ocasional)","Ninguno","Omeprazol 20mg c/12h","Ninguno","Sulfato ferroso 300mg c/12h","Salbutamol inhalador 100mcg","Ninguno","Calcio 600mg + Vitamina D c/24h","Ninguno","Sertralina 50mg c/24h","Ninguno","Levotiroxina 75mcg c/24h","Ninguno","Atorvastatina 20mg c/24h","Ninguno","Metformina 500mg c/12h"];
    const habitos_arr = ["No fuma, no consume alcohol, actividad física leve 3x/semana","Sedentaria, no fuma, consume alcohol ocasionalmente en eventos sociales","Fuma ocasionalmente (2-3 cig/sem), actividad física moderada","No fuma, dieta controlada para diabetes, camina 30 min diarios","Trabajo físico intenso, no fuma, no consume alcohol","No fuma, practica yoga 3 veces por semana, dieta vegetariana","No fuma, consume alcohol socialmente, sedentario","Actividad física regular (trote 5km/día), no fuma ni bebe","Agricultor activo, no fuma ni bebe, dieta natural","Sedentaria, no fuma, dieta regular con exceso de carbohidratos","Fuma 5 cigarrillos/día (en reducción), no consume alcohol","No fuma, camina 30 min diarios, dieta equilibrada","No fuma, actividad física moderada (bicicleta), dieta variada","No fuma, practica natación 2x/semana, no consume alcohol","Fuma ocasionalmente, sedentario, trabajo nocturno","No fuma, dieta hipocalórica activa, camina 20 min diarios","Sedentario, no fuma, consume café en exceso (5 tazas/día)","No fuma, actividad física leve, dieta equilibrada","Trabaja con materiales industriales, no fuma, bebe ocasionalmente","No fuma, hace ejercicio 2 veces por semana, dieta mediterránea"];
    const obs_arr = ["Sin observaciones adicionales","Paciente colaboradora y puntual en controles","Requiere seguimiento mensual por cuadro crónico","Control glicémico cada 3 meses, buen cumplimiento","Refiere dolor lumbar crónico desde 2018, usa faja ortopédica","Migraña frecuente asociada a estrés laboral y ciclo menstrual","Historia de ITU recurrente, 3 episodios en 2 años","Piel atópica, evitar productos con fragancia y conservantes","Control hematológico pendiente a los 60 días","Usa inhalador a demanda, buen control respiratorio hasta la fecha","Se indica radiografía de tórax y espirometría anual","Antecedente de caída con fractura de muñeca izquierda en 2023","Periodista con turnos irregulares, estrés laboral elevado","En terapia psicológica activa, buena evolución reportada","Trabaja extensas jornadas nocturnas, requiere control de vista","Hipotiroidismo controlado, TSH dentro de rango en último control","Hiperacidez gástrica recurrente, evitar AINEs","En control lipídico trimestral, buena adherencia al tratamiento","Dermatitis de contacto por trabajo con solventes, usa guantes","Buena adherencia al tratamiento, sin complicaciones reportadas"];
    const pesos   = [78,62,85,68,90,58,82,65,88,60,75,55,80,63,77,59,83,61,86,64];
    const alturas = [172,158,175,162,180,160,174,163,176,156,170,155,178,161,173,157,177,159,179,162];
    const contactNombres = ["Rosa Macías Vera","Pedro Anchundia Bravo","Carmen Mero Cevallos","Luis Holguín Flores","Gabriela Solórzano Meza","Marco Mendoza Páez","Fanny Intriago Loor","Carlos Chavez Bailón","Lucía Pincay Chinga","Tomás López Quijije","Esperanza Moreira Zambrano","Fernando Rivera Alvia","Cecilia Arteaga García","Raúl Benítez Burgos","Adriana Muñoz Palacios","Roberto Villavicencio Saltos","Elena Alvarado Frías","Pablo Giler Mero","Mariana Vélez Rodríguez","Héctor Monserrate Pico"];
    const empresas_arr = ["Universidad ULEAM","","Comercial El Sol S.A.","Hospital General de Manta","ULEAM – Depto. Infraestructura","","Constructora Pacífico S.A.","Hospital Básico de Manta","Agrícola Manabí Ltda.","","Eléctrica del Pacífico","","Diario La Hora – Sucursal Manta","Clínica San Francisco","","","Banco del Pacífico – Agencia Manta","Farmacia Cruz Azul","Taller Automotriz Los Andes",""];

    // Síntomas variados y clínicamente coherentes por diagnóstico
    const sintomasPorDiag = [
        "Epigastralgia urente de moderada intensidad que empeora postprandialmente. Náuseas ocasionales sin vómito. Sensación de plenitud gástrica. Pirosis frecuente especialmente al acostarse.",
        "Cefalea occipital matutina recurrente. Visión borrosa transitoria en episodios de estrés. Palpitaciones ocasionales. Sensación de calor en la cara. Sin pérdida de consciencia.",
        "Rinorrea hialina profusa, estornudos frecuentes en salvas. Congestión nasal bilateral. Tos seca irritativa. Odinofagia leve. Astenia y febrícula de 37.8°C desde hace 3 días.",
        "Polidipsia marcada (bebe más de 3 litros/día). Poliuria con nicturia. Pérdida de peso involuntaria de 4 kg en 2 meses. Fatiga crónica. Cicatrización lenta de herida en pie derecho.",
        "Lumbalgia mecánica de moderada a severa irradiada hacia glúteo derecho. Aumenta con la flexión y bipedestación prolongada. Contractura paravertebral palpable. Sin déficit neurológico distal.",
        "Hemicránea pulsátil derecha de alta intensidad con foto y fonofobia. Náuseas sin vómito. Antecedente de aura visual (escotoma centelleante) 20 minutos previos. Dura 4-6 horas sin medicación.",
        "Disuria, polaquiuria y urgencia miccional desde hace 48 horas. Orina turbia con olor fétido. Dolor suprapúbico de intensidad moderada. Temperatura de 37.6°C. Sin hematuria macroscópica.",
        "Prurito intenso en antebrazo y cuello con eritema y vesículas pequeñas. Piel seca con descamación. Antecedente de contacto con detergente nuevo hace 5 días. Sin afectación mucosa.",
        "Astenia progresiva de 3 semanas de evolución. Palidez mucocutánea. Cabello frágil con caída aumentada. Palpitaciones con el esfuerzo. Parestesias en extremidades. Sin sangrado activo reportado.",
        "Disnea sibilante de aparición brusca desencadenada por exposición a polvo. Tos seca con sibilancias audibles. Sensación de opresión torácica. Usa inhalador con mejoría parcial. Sin cianosis."
    ];

    const pacientes = [];
    const citas     = [];
    const consultas = [];

    for (let i = 0; i < 20; i++) {
        const sec    = String(i + 1).padStart(2, '0');
        const cedula = '1312345' + sec.padStart(3,'0');
        const anioNac = 1965 + (i * 2);
        const mesNac  = String((i % 12) + 1).padStart(2,'0');
        const diaNac  = String((i % 28) + 1).padStart(2,'0');
        const fnac    = anioNac + '-' + mesNac + '-' + diaNac;
        const edad    = 2026 - anioNac;

        const pesoKg  = pesos[i];
        const altCm   = alturas[i];
        const altM    = altCm / 100;
        const imcVal  = (pesoKg / (altM * altM)).toFixed(1);
        let   clsIMC  = '';
        if      (imcVal < 18.5) clsIMC = 'Bajo peso';
        else if (imcVal < 25)   clsIMC = 'Normal';
        else if (imcVal < 30)   clsIMC = 'Sobrepeso';
        else                    clsIMC = 'Obesidad';

        const tieneSeg = (i % 3 === 0);
        const emailNorm = nombres[i].toLowerCase()
            .replace(/ /g,'').replace(/á/g,'a').replace(/é/g,'e')
            .replace(/í/g,'i').replace(/ó/g,'o').replace(/ú/g,'u') + '@gmail.com';

        pacientes.push({
            id: cedula,
            cedula: cedula,
            nroHistoria: 'HC-2026-' + String(i + 1).padStart(4,'0'),
            nombres: nombres[i],
            apellidos: apellidos[i],
            fechaNacimiento: fnac,
            edad: edad + ' años',
            genero: generos[i],
            tipoSangre: sangres[i],
            estadoCivil: estados_c[i],
            ocupacion: ocupaciones[i],
            nacionalidad: 'Ecuatoriana',
            instruccion: i % 3 === 0 ? 'Primaria' : i % 3 === 1 ? 'Secundaria' : 'Superior',
            etnia: 'Mestizo/a',
            lugarNacimiento: lugaresNac[i],
            telCelular: '0993214' + sec.padStart(3,'0'),
            telFijo: i % 4 === 0 ? '052' + String(610000 + i) : '',
            email: emailNorm,
            direccion: calles[i],
            sector: sectores[i],
            ciudad: 'Manta',
            provincia: 'Manabí',
            referenciaDomicilio: referencias[i],
            contactoNombre: contactNombres[i],
            contactoRelacion: i % 2 === 0 ? 'Cónyuge' : 'Hijo/a',
            contactoTel: '0994' + String(300000 + i),
            contactoDireccion: 'Sector ' + sectores[(i + 1) % 20] + ', ' + referencias[(i + 2) % 20],
            alergias: alergias[i],
            medicamentos: medicamentos_arr[i],
            antPersonales: i % 4 === 0 ? 'Hipertensión arterial diagnosticada en 2019' : i % 4 === 1 ? 'Gastritis crónica desde 2021' : i % 4 === 2 ? 'Asma bronquial desde la infancia' : 'Ninguno relevante',
            antFamiliares: i % 5 === 0 ? 'Diabetes tipo 2 (padre). Hipertensión (abuelo materno).' : i % 5 === 1 ? 'Cáncer gástrico (madre). Diabetes (tía).' : i % 5 === 2 ? 'Hipertensión arterial (ambos padres).' : i % 5 === 3 ? 'Asma (hermano mayor).' : 'Sin antecedentes familiares relevantes.',
            habitos: habitos_arr[i],
            obsAdicionales: obs_arr[i],
            peso: String(pesoKg),
            altura: String(altCm),
            imc: imcVal,
            clasificacionIMC: clsIMC,
            seguro: tieneSeg ? 'IESS (Seguro General)' : '',
            nroSeguro: tieneSeg ? '1312345' + sec : '',
            tipoAfiliacion: tieneSeg ? 'Activo' : '',
            empresa: tieneSeg ? empresas_arr[i] : '',
            fechaRegistro: '2026-05-15',
            activo: true
        });

        const estadosCita = ['pendiente','confirmada','cancelada','confirmada'];
        const horaBase    = 8 + (i % 9);
        citas.push({
            id: 'cita_' + (100 + i),
            pacienteId: cedula,
            paciente: nombres[i] + ' ' + apellidos[i],
            pacienteCedula: cedula,
            doctor: doctores[i % 4],
            especialidad: i % 2 === 0 ? 'Medicina General' : 'Pediatría',
            fecha: '2026-05-' + String(20 + (i % 9)).padStart(2,'0'),
            hora: String(horaBase).padStart(2,'0') + ':00',
            motivo: ['Gastritis','Hipertensión','Gripe','Diabetes','Lumbalgia','Migraña','ITU','Dermatitis','Anemia','Asma'][i % 10] + ' — control',
            estado: estadosCita[i % 4],
            creado: '2026-05-14'
        });

        // Cada paciente tiene entre 1 y 3 consultas con síntomas distintos
        const numCons = 1 + (i % 3);
        for (let k = 0; k < numCons; k++) {
            const diagIdx = (i + k) % 10;
            const fechaCons = '2026-05-' + String(1 + (i % 9) + k * 2).padStart(2,'0');
            const presionSis = 110 + (i % 6) * 5 + (k * 5);
            const presionDia = 70  + (i % 4) * 5;
            const tempVal    = (36.2 + (i % 5) * 0.2 + k * 0.1).toFixed(1);
            const satVal     = 95 + (i % 5) - k;
            const fcVal      = 68 + (i % 15) + k * 3;
            const frVal      = 16 + (i % 6);
            const tratamientos = [
                "Omeprazol 20mg c/12h por 14 días, dieta blanda sin irritantes. Control en 2 semanas.",
                "Losartán 50mg c/24h, restricción de sodio. Control de TA en 30 días. MAPA si persiste.",
                "Paracetamol 500mg c/8h por 5 días. Reposo relativo. Hidratación abundante. Control si fiebre.",
                "Metformina 850mg c/12h con alimentos. Dieta hipocalórica. Glucometría diaria. Control en 1 mes.",
                "Ibuprofeno 400mg c/8h por 7 días. Fisioterapia 3x/semana. Faja lumbar. Evitar cargas.",
                "Sumatriptán 50mg en crisis. Ibuprofeno 600mg como segunda opción. Profilaxis con propranolol a evaluar.",
                "Amoxicilina 500mg c/8h por 7 días. Nitrofurantoína como alternativa. Hidratación 2L/día. Urocultivo control.",
                "Loratadina 10mg c/24h. Crema hidrocortisona 0.5% c/12h por 7 días. Evitar alérgeno identificado.",
                "Sulfato ferroso 300mg c/12h, alejado de comidas. Vitamina C para absorción. Control Hb en 60 días.",
                "Salbutamol 100mcg c/6h en crisis. Budesonida inhalada c/12h. Control espirométrico en 3 meses."
            ];
            consultas.push({
                id: 'cons_' + (200 + i * 3 + k),
                idPaciente: cedula,
                fecha: fechaCons,
                doctor: doctores[(i + k) % 4],
                motivo: ['Control de gastritis','Control de hipertensión','Consulta por gripe','Control de diabetes','Dolor lumbar agudo','Cefalea intensa','Infección urinaria','Reacción alérgica','Control por anemia','Crisis asmática'][diagIdx],
                sintomas: sintomasPorDiag[diagIdx],
                presion: presionSis + '/' + presionDia,
                temp: tempVal,
                peso: String(pesoKg),
                altura: String(altCm),
                imc: imcVal,
                saturacion: String(Math.max(90, satVal)),
                frecCard: String(fcVal),
                frecResp: String(frVal),
                diagnostico: ['Gastritis crónica (K29.5)','Hipertensión arterial grado I (I10)','Rinofaringitis aguda viral (J00)','Diabetes mellitus tipo 2 controlada (E11.9)','Lumbalgia mecánica (M54.5)','Migraña sin aura (G43.0)','Infección urinaria baja (N30.0)','Dermatitis de contacto alérgica (L23)','Anemia ferropénica (D50.9)','Asma bronquial moderada persistente (J45.1)'][diagIdx],
                tratamiento: tratamientos[diagIdx],
                receta: k === 0 ? 'Biometría hemática completa, chemistry básico, urianálisis' : k === 1 ? 'ECG de reposo, ecocardiograma si TA no cede' : 'Seguimiento clínico sin exámenes adicionales',
                seguimiento: k === 0 ? '30 días' : k === 1 ? '15 días' : '60 días',
                observaciones: obs_arr[i]
            });
        }
    }

    storage.set('pacientes', pacientes);
    storage.set('citas', citas);
    storage.set('consultas', consultas);
    localStorage.setItem('uleam_seed', SEED_VERSION);
    console.log('[ULEAM] Seed ' + SEED_VERSION + ' inyectado: ' + pacientes.length + ' pacientes, ' + consultas.length + ' consultas.');
})();
