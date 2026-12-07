// LISTA DE CUMPLEAÑOS

const cumpleanos = [

    {
        nombre: "jose luis",
        apellido: "huanacuni flores",
        dia: 4,
        mes: 8
    },

    {
        nombre: "DAVID O.",
        apellido: "VILLANUEVA CASTRO",
        dia: 19,
        mes: 8
    },

    {
        nombre: "CESAR U.",
        apellido: "BEDON NAVARRO",
        dia: 20,
        mes: 8
    },

    {
        nombre: "ANTHONY L.",
        apellido: "TRILLO CANALES",
        dia: 22,
        mes: 8
    },

    {
        nombre: "ALEXANDRA I.",
        apellido: "MELGAREJO ROMERO",
        dia: 26,
        mes: 8
    },

    {
        nombre: "ALICIA",
        apellido: "GARCIA LOPEZ",
        dia: 17,
        mes: 11
    }

];

// NOMBRES DE LOS MESES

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
    "DICIEMBRE",
];

// DÍAS DE LA SEMANA

const diasSemana = [
    "Domingo",
    "Lunes",
    "Martes",
    "Miércoles",
    "Jueves",
    "Viernes",
    "Sábado",
];

// FECHA ACTUAL

const hoy = new Date();

const tituloHoy = document.getElementById("tituloHoy");
const mensajeHoy = document.getElementById("mensajeHoy");
const lista = document.getElementById("listaCumpleanos");

// COMPROBAR CUMPLEAÑOS DE HOY

const cumpleanosHoy = cumpleanos.filter(persona =>
    persona.dia === hoy.getDate() &&
    persona.mes === hoy.getMonth()
);

if (cumpleanosHoy.length > 0) {

    tituloHoy.textContent = "¡HOY TENEMOS CUMPLEAÑOS!";

    mensajeHoy.textContent =
        "¡Hoy es un día especial! 🎂";

} else {

    tituloHoy.textContent = "SIN CUMPLEAÑOS POR HOY";

    mensajeHoy.textContent = "Hoy guardamos las tortas";

}

// CALCULAR LAS PRÓXIMAS FECHAS

const proximos = cumpleanos.map(persona => {

    let fecha = new Date(
        hoy.getFullYear(),
        persona.mes,
        persona.dia
    );

    // Comprobar que la fecha sea válida

    if (
        fecha.getMonth() !== persona.mes ||
        fecha.getDate() !== persona.dia
    ) {
        return null;
    }

    // Si el cumpleaños ya pasó, pasar al siguiente año

    if (
        fecha < new Date(
            hoy.getFullYear(),
            hoy.getMonth(),
            hoy.getDate()
        )
    ) {
        fecha.setFullYear(fecha.getFullYear() + 1);
    }

    return {
        ...persona,
        fecha: fecha
    };

}).filter(persona => persona !== null);

// ORDENAR POR FECHA

proximos.sort((a, b) =>
    a.fecha - b.fecha
);

// MOSTRAR LOS PRÓXIMOS 12 MESES

const limite = new Date(
    hoy.getFullYear(),
    hoy.getMonth() + 12,
    hoy.getDate()
);

const siguientes = proximos.filter(persona =>
    persona.fecha <= limite
);

// AGRUPAR POR MES Y AÑO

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

// MOSTRAR LOS CUMPLEAÑOS EN LA PÁGINA

Object.values(grupos).forEach(grupo => {

    const seccion = document.createElement("section");

    const titulo = document.createElement("div");

    titulo.className = "mes-titulo";

    titulo.textContent =
        nombresMeses[grupo.mes] + " " + grupo.año;

    seccion.appendChild(titulo);

    grupo.personas.forEach(persona => {

        const dia = persona.fecha.getDate();

        const nombreDia =
            diasSemana[persona.fecha.getDay()];

        const fila = document.createElement("div");

        fila.className = "persona";

        const icono = document.createElement("div");
        icono.className = "icono";

        const nombre = document.createElement("div");
        nombre.className = "nombre";
        nombre.textContent =
            persona.nombre + " " + persona.apellido;

        const fecha = document.createElement("div");
        fecha.className = "fecha";

        const numero = document.createElement("strong");
        numero.textContent = dia;

        const diaTexto = document.createElement("span");
        diaTexto.textContent = nombreDia;

        fecha.appendChild(numero);
        fecha.appendChild(diaTexto);

        fila.appendChild(icono);
        fila.appendChild(nombre);
        fila.appendChild(fecha);

        seccion.appendChild(fila);

    });

    lista.appendChild(seccion);

});