
// ======================================
// LISTA DE CUMPLEAÑOS
// Los meses se escriben del 1 al 12
// ======================================

const cumpleanos = [

    {
        nombre: "JOSE LUIS",
        apellido: "HUANACUNI FLORES",
        dia: 4,
        mes: 8
    },

    {
        nombre: "DAVID O.",
        apellido: "VILLANUEVA CASTRO",
        dia: 19,
        mes: 9
    },

    {
        nombre: "CESAR U.",
        apellido: "BEDON NAVARRO",
        dia: 20,
        mes: 9
    },

    {
        nombre: "ANTHONY L.",
        apellido: "TRILLO CANALES",
        dia: 22,
        mes: 9
    },

    {
        nombre: "ALEXANDRA I.",
        apellido: "MELGAREJO ROMERO",
        dia: 26,
        mes: 9
    },

    {
        nombre: "ALICIA",
        apellido: "GARCIA LOPEZ",
        dia: 17,
        mes: 12
    }

];

// ======================================
// NOMBRES DE LOS MESES
// ======================================

const nombresMeses = [
    "ENERO",
    "FEBRERO",
    "MARZO",
    "ABRIL",
    "MAYO",
    "JUNIO",
    "JULIO",
    "AGOSTO",
    "SEPTIEMBRE",
    "OCTUBRE",
    "NOVIEMBRE",
    "DICIEMBRE"
];

// ======================================
// DÍAS DE LA SEMANA
// ======================================

const diasSemana = [
    "Domingo",
    "Lunes",
    "Martes",
    "Miércoles",
    "Jueves",
    "Viernes",
    "Sábado"
];

// ======================================
// FECHA Y HORA ACTUAL
// ======================================

const hoy = new Date();

const tituloHoy = document.getElementById("tituloHoy");
const mensajeHoy = document.getElementById("mensajeHoy");
const lista = document.getElementById("listaCumpleanos");

// ======================================
// COMPROBAR CUMPLEAÑOS DE HOY
// ======================================

const cumpleanosHoy = cumpleanos.filter(persona =>
    persona.dia === hoy.getDate() &&
    persona.mes === hoy.getMonth() + 1
);

if (cumpleanosHoy.length > 0) {

    tituloHoy.textContent = "¡HOY TENEMOS CUMPLEAÑOS!";

    mensajeHoy.textContent =
        "¡Hoy es un día especial! 🎂";

} else {

    tituloHoy.textContent = "SIN CUMPLEAÑOS POR HOY";

    mensajeHoy.textContent =
        "Hoy guardamos las tortas";

}

// ======================================
// CALCULAR LOS PRÓXIMOS CUMPLEAÑOS
// ======================================

const proximos = cumpleanos.map(persona => {

    // Validar día y mes

    if (
        !Number.isInteger(persona.dia) ||
        !Number.isInteger(persona.mes) ||
        persona.mes < 1 ||
        persona.mes > 12 ||
        persona.dia < 1 ||
        persona.dia > 31
    ) {
        console.error("Fecha incorrecta:", persona);
        return null;
    }

    let fecha = new Date(
        hoy.getFullYear(),
        persona.mes - 1,
        persona.dia
    );

    // Comprobar que la fecha exista

    if (
        fecha.getMonth() !== persona.mes - 1 ||
        fecha.getDate() !== persona.dia
    ) {
        console.error("Fecha inválida:", persona);
        return null;
    }

    // Si el cumpleaños ya pasó,
    // mostrarlo para el siguiente año.

    const hoySinHora = new Date(
        hoy.getFullYear(),
        hoy.getMonth(),
        hoy.getDate()
    );

    if (fecha < hoySinHora) {
        fecha.setFullYear(fecha.getFullYear() + 1);
    }

    return {
        ...persona,
        fecha: fecha
    };

}).filter(persona => persona !== null);

// ======================================
// ORDENAR POR FECHA
// ======================================

proximos.sort((a, b) =>
    a.fecha - b.fecha
);

// ======================================
// MOSTRAR LOS PRÓXIMOS 12 MESES
// ======================================

const limite = new Date(
    hoy.getFullYear(),
    hoy.getMonth() + 12,
    hoy.getDate()
);

const siguientes = proximos.filter(persona =>
    persona.fecha <= limite
);

// ======================================
// AGRUPAR POR MES Y AÑO
// ======================================

const grupos = {};

siguientes.forEach(persona => {

    const clave =
        persona.fecha.getFullYear() + "-" +
        persona.fecha.getMonth();

    if (!grupos[clave]) {

        grupos[clave] = {
            mes: persona.fecha.getMonth(),
            año: persona.fecha.getFullYear(),
            personas: []
        };

    }

    grupos[clave].personas.push(persona);

});

// ======================================
// MOSTRAR LOS CUMPLEAÑOS
// ======================================

Object.values(grupos).forEach(grupo => {

    const seccion = document.createElement("section");

    // TÍTULO DEL MES

    const titulo = document.createElement("div");

    titulo.className = "mes-titulo";

    titulo.textContent =
        nombresMeses[grupo.mes] + " " + grupo.año;

    seccion.appendChild(titulo);

    // LISTA DE PERSONAS

    grupo.personas.forEach(persona => {

        const dia = persona.fecha.getDate();

        const nombreDia =
            diasSemana[persona.fecha.getDay()];

        const fila = document.createElement("div");

        fila.className = "persona";

        // ICONO

        const icono = document.createElement("div");

        icono.className = "icono";

        // NOMBRE Y APELLIDO

        const nombre = document.createElement("div");

        nombre.className = "nombre";

        nombre.textContent =
            persona.nombre + " " + persona.apellido;

        // FECHA

        const fecha = document.createElement("div");

        fecha.className = "fecha";

        const numero = document.createElement("strong");

        numero.textContent = dia;

        const diaTexto = document.createElement("span");

        diaTexto.textContent = nombreDia;

        fecha.appendChild(numero);

        fecha.appendChild(diaTexto);

        // AGREGAR ELEMENTOS

        fila.appendChild(icono);

        fila.appendChild(nombre);

        fila.appendChild(fecha);

        seccion.appendChild(fila);

    });

    lista.appendChild(seccion);

});

// ======================================
// MOSTRAR FECHA Y HORA ACTUAL (OPCIONAL)
// ======================================

const fechaActual = document.getElementById("fechaActual");

if (fechaActual) {

    function actualizarFecha() {

        const ahora = new Date();

        fechaActual.textContent =
            ahora.toLocaleDateString("es-PE", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            }) + " | " +
            ahora.toLocaleTimeString("es-PE");

    }

    actualizarFecha();

    setInterval(actualizarFecha, 1000);

}
