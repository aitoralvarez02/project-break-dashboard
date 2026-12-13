// Elementos del HTML: formulario de la clave, input, botón, tiempo actual y previsión por horas
const tiempoControles = document.querySelector(".tiempo-controles");
const tiempoClave = document.querySelector("#tiempo-clave");
const tiempoBoton = document.querySelector(".tiempo-boton");
const tiempoActual = document.querySelector(".tiempo-actual");
const tiempoHoras = document.querySelector(".tiempo-horas");

// Ciudad de la que se pide el tiempo
const ciudad = "Madrid";

// Función para leer la clave guardada en localStorage
function leerClave() {
    return localStorage.getItem("claveTiempo");
}

// Función para crear un párrafo con su clase y texto, y añadirlo al contenedor
function pintarDato(contenedor, clase, texto) {
    const p = document.createElement("p");
    p.classList.add(clase);
    p.textContent = texto;
    contenedor.appendChild(p);
}

// Función para pintar la ciudad, el icono y los datos del tiempo actual
function pintarActual(datos){
    const lugar = datos.location;
    const actual = datos.current;

    // Parte izquierda (ciudad, estado, icono, temperatura) y derecha (datos)
    const principal = document.createElement("div");
    principal.classList.add("tiempo-principal");
    const datosDerecha = document.createElement("div");
    datosDerecha.classList.add("tiempo-datos");

    const titulo = document.createElement("h2");
    titulo.classList.add("tiempo-ciudad");
    titulo.textContent = lugar.name + ", " + lugar.country;
    principal.appendChild(titulo);
    pintarDato(principal, "tiempo-estado", actual.condition.text);

    // El icono llega sin protocolo, incluimos https
    const icono = document.createElement("img");
    icono.classList.add("tiempo-icono");
    icono.src = "https:" + actual.condition.icon;
    icono.alt = actual.condition.text;
    principal.appendChild(icono);

    // Pintamos todos los datos
    pintarDato(principal, "tiempo-temperatura", actual.temp_c + " °C");
    pintarDato(datosDerecha, "tiempo-dato", "Precipitaciones: " + actual.precip_mm + " mm");
    pintarDato(datosDerecha, "tiempo-dato", "Humedad: " + actual.humidity + " %");
    pintarDato(datosDerecha, "tiempo-dato", "Viento: " + actual.wind_kph + " km/h");

    tiempoActual.appendChild(principal);
    tiempoActual.appendChild(datosDerecha);
}

// Función para pintar la hora, el icono y la temperatura de cada hora del día actual
function pintarHoras(datos) {
    const horas = datos.forecast.forecastday[0].hour;
    horas.forEach(hora => {
        const li = document.createElement("li");
        li.classList.add("tiempo-hora");

        // Pasar de "2026-12-13 00:00" a "00:00"
        const textoHora = document.createElement("p");
        textoHora.textContent = hora.time.split(" ")[1];

        const icono = document.createElement("img");
        icono.src = "https:" + hora.condition.icon;
        icono.alt = hora.condition.text;

        const temperatura = document.createElement("p");
        temperatura.textContent = hora.temp_c + " °C";

        li.appendChild(textoHora);
        li.appendChild(icono);
        li.appendChild(temperatura);
        tiempoHoras.appendChild(li);
    });
}

// Función para pedir el tiempo a WeatherAPI con la clave guardada
async function pedirTiempo() {
    const url = `https://api.weatherapi.com/v1/forecast.json?key=${leerClave()}&q=${ciudad}&lang=es`;
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Error al pedir el tiempo: " + response.status);
        }
        const datos = await response.json();
        pintarActual(datos);
        pintarHoras(datos);
    } catch(error) {
        console.error(error);
    }
}

// Función para guardar la clave y ocultar el formulario
function guardarClave() {
    const clave = tiempoClave.value.trim();
    if (clave === ""){
        alert("Introduce tu clave de WeatherAPI");
    } else {
        localStorage.setItem("claveTiempo", clave);
        tiempoControles.hidden = true;
        pedirTiempo();
    }
}

// Al hacer click en el botón guardamos la clave
tiempoBoton.addEventListener("click", guardarClave);

// Si ya hay clave guardada, ocultamos el formulario
if (leerClave()) {
    tiempoControles.hidden = true;
    pedirTiempo();
}