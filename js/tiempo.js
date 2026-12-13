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

// Función para crear una fila de datos con el nombre y el valor en negrita
function pintarFila(contenedor, nombre, valor) {
    const p = document.createElement("p");
    p.classList.add("tiempo-dato");
    const strong = document.createElement("strong");
    strong.textContent = valor;
    p.textContent = nombre;
    p.appendChild(strong);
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
    pintarFila(datosDerecha, "Precipitaciones", actual.precip_mm + " mm");
    pintarFila(datosDerecha, "Humedad", actual.humidity + " %");
    pintarFila(datosDerecha, "Viento", actual.wind_kph + " km/h");

    tiempoActual.appendChild(principal);
    tiempoActual.appendChild(datosDerecha);
}

// Función para pintar la hora, el icono y la temperatura de cada hora del día actual
function pintarHoras(datos) {
    const horas = datos.forecast.forecastday[0].hour;
    // Hora actual de la ciudad ("2026-12-13 21:05" -> 21)
    const horaActual = Number(datos.location.localtime.split(" ")[1].split(":")[0]);
    horas.forEach((hora, indice) => {
        const li = document.createElement("li");
        li.classList.add("tiempo-hora");

        // Pasar de "2026-12-13 00:00" a "00:00"
        const textoHora = document.createElement("p");
        textoHora.textContent = hora.time.split(" ")[1];

        // La hora actual se llama "Ahora" y lleva el borde ámbar
        if (indice === horaActual) {
            textoHora.textContent = "Ahora";
            li.classList.add("tiempo-hora-actual");
        }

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

    // La fila empieza en "Ahora" (las horas anteriores quedan a la izquierda, con scroll)
    const ahora = document.querySelector(".tiempo-hora-actual");
    tiempoHoras.scrollLeft = ahora.offsetLeft - tiempoHoras.offsetLeft;
}

// Función para pedir el tiempo a WeatherAPI con la clave guardada
async function pedirTiempo() {
    const url = `https://api.weatherapi.com/v1/forecast.json?key=${leerClave()}&q=${ciudad}&lang=es`;
    try {
        const response = await fetch(url);
        if (!response.ok) {
            // Clave incorrecta (401) o desactivada (403): la borramos y volvemos a mostrar el formulario
            if (response.status === 401 || response.status === 403) {
                localStorage.removeItem("claveTiempo");
                tiempoClave.value = "";
                tiempoControles.hidden = false;
            }
            throw new Error("Error al pedir el tiempo: " + response.status);
        }
        const datos = await response.json();
        pintarActual(datos);
        pintarHoras(datos);
    } catch(error) {
        console.error(error);
        alert("No se ha podido cargar el tiempo. Revisa tu clave de WeatherAPI o tu conexión.");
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