// DATOS DEL MONITOREO

const datos = {

    1: {
        humo: "Bajo",
        polvo: "Medio",
        olores: "Bajo",
        trafico: "Alto"
    },

    2: {
        humo: "Medio",
        polvo: "Medio",
        olores: "Bajo",
        trafico: "Medio"
    },

    3: {
        humo: "Bajo",
        polvo: "Bajo",
        olores: "Bajo",
        trafico: "Medio"
    },

    4: {
        humo: "Medio",
        polvo: "Alto",
        olores: "Medio",
        trafico: "Alto"
    },

    5: {
        humo: "Bajo",
        polvo: "Medio",
        olores: "Bajo",
        trafico: "Medio"
    }

};


// MOSTRAR DÍA

function mostrarDia(dia) {

    const dato = datos[dia];

    const resultado = document.getElementById("resultadoDia");

    resultado.innerHTML = `
        <h3>Día ${dia}</h3>

        <p>💨 <strong>Humo:</strong> ${dato.humo}</p>

        <p>🌫️ <strong>Polvo:</strong> ${dato.polvo}</p>

        <p>👃 <strong>Olores:</strong> ${dato.olores}</p>

        <p>🚗 <strong>Tráfico vehicular:</strong> ${dato.trafico}</p>
    `;
}


// INFORMACIÓN DE LOS FACTORES

const factores = {

    trafico: {
        titulo: "Tráfico vehicular",
        valor: 100,
        numero: 5,
        texto: "Fue observado durante los cinco días registrados."
    },

    polvo: {
        titulo: "Polvo",
        valor: 100,
        numero: 5,
        texto: "Se observó durante los cinco días del monitoreo."
    },

    humo: {
        titulo: "Humo",
        valor: 80,
        numero: 4,
        texto: "Fue registrado durante cuatro de los cinco días."
    },

    olores: {
        titulo: "Olores fuertes",
        valor: 40,
        numero: 2,
        texto: "Fue registrado durante dos de los cinco días."
    }

};


// MOSTRAR FACTOR

function mostrarFactor(factor) {

    const datosFactor = factores[factor];

    document.getElementById("factorTitulo").textContent =
        datosFactor.titulo;

    document.getElementById("factorTexto").textContent =
        `${datosFactor.texto} Frecuencia: ${datosFactor.numero}/5 días.`;

    const barra = document.getElementById("chartFill");

    barra.style.width = datosFactor.valor + "%";

    barra.textContent = datosFactor.numero;
}


// INDICADOR DE CALIDAD

function calidadAire(nivel) {

    const resultado = document.getElementById("qualityResult");

    if (nivel === "buena") {

        resultado.innerHTML =
            "🟢 Calidad favorable. Las condiciones observadas presentan pocas señales de contaminación.";

    }

    if (nivel === "moderada") {

        resultado.innerHTML =
            "🟡 Calidad moderada. Se recomienda prestar atención a las fuentes de humo, polvo y tráfico.";

    }

    if (nivel === "mala") {

        resultado.innerHTML =
            "🔴 Calidad desfavorable. Es importante reducir las fuentes de contaminación y mejorar las condiciones ambientales.";

    }
}


// PROPUESTAS

function mostrarPropuesta(tipo) {

    const resultado =
        document.getElementById("proposalResult");

    if (tipo === "basura") {

        resultado.innerHTML = `
            <strong>🗑️ Manejo de residuos</strong>
            <p>
                Evitar la quema de basura y promover la correcta
                separación y disposición de los residuos.
            </p>
        `;

    }

    if (tipo === "transporte") {

        resultado.innerHTML = `
            <strong>🚲 Transporte sostenible</strong>
            <p>
                Promover caminar, utilizar bicicleta o compartir
                transporte cuando sea posible.
            </p>
        `;

    }

    if (tipo === "limpieza") {

        resultado.innerHTML = `
            <strong>🧹 Limpieza de espacios</strong>
            <p>
                Mantener limpios los espacios comunes para disminuir
                la acumulación y dispersión de polvo.
            </p>
        `;

    }

    if (tipo === "areas") {

        resultado.innerHTML = `
            <strong>🌳 Áreas verdes</strong>
            <p>
                Cuidar los árboles y espacios verdes de la comunidad
                y promover su conservación.
            </p>
        `;

    }
}


// BOTÓN PRINCIPAL

function mostrarProyecto() {

    document.getElementById("datos").scrollIntoView({
        behavior: "smooth"
    });

}