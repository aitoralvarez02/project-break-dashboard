// Elementos del HTML: input de nombre y url, botón y ul
const linksTitulo = document.querySelector("#links-titulo");
const linksUrl = document.querySelector("#links-url");
const linksBoton = document.querySelector(".links-boton");
const linksLista = document.querySelector(".links-lista");

// Lectura de links guardados en localStorage
function leerLinks() {
    return JSON.parse(localStorage.getItem("links")) || [];
}

// Guardado de links en el localStorage o borra la clave si no queda ninguno
function guardarLinks(links) {
    if (links.length === 0) {
        localStorage.removeItem("links");
    } else {
        localStorage.setItem("links", JSON.stringify(links));
    }
}

// Función que verifica que la URL introducida sea válida
function urlValida(url) {
    try {
        const direccion = new URL(url);
        return direccion.hostname.includes(".");
    } catch {
        return false;
    }
}

// Eliminar el link de la pantalla y del localStorage al pulsar el botón "Eliminar"
function eliminarLink(li, titulo, url) {
    li.remove();
    const links = leerLinks();
    const posicion = links.findIndex(link => link.titulo === titulo && link.url === url);
    // Solo se borra si el link sigue guardado (puede haberse borrado ya en otra pestaña)
    if (posicion !== -1) {
        links.splice(posicion, 1);
        guardarLinks(links);
    }
}

// Función que pinta el link
function pintarLink(titulo, url) {
    // Caja de cada link de la lista
    const li = document.createElement("li");
    li.classList.add("links-elemento");

    // Parte que se ve y se pulsa: muestra el título y, al pulsarlo, abre la web en otra pestaña
    const enlace = document.createElement("a");
    enlace.classList.add("links-enlace");
    enlace.href = url;
    enlace.textContent = titulo;
    enlace.target = "_blank";

    // Botón de eliminar junto a cada link
    const botonEliminar = document.createElement("button");
    botonEliminar.classList.add("links-eliminar");
    botonEliminar.type = "button";
    botonEliminar.textContent = "x";
    // Texto para lectores de pantalla
    botonEliminar.setAttribute("aria-label", "Eliminar " + titulo);
    botonEliminar.addEventListener("click", () => eliminarLink(li, titulo, url));

    // Incorporar el enlace en la pantalla
    li.appendChild(enlace);
    li.appendChild(botonEliminar);
    linksLista.appendChild(li);
}

// Función que lee los inputs, valida y añade el link
function añadirLink() {
    const titulo = linksTitulo.value.trim();
    let url = linksUrl.value.trim();
    if (titulo === "" && url === "") {
        alert("Escribe un título para el link y pega su URL");
    } else if (titulo === "") {
        alert("Escribe un título para el link");
    } else if (url === "") {
        alert("Pega la URL del link");
    } else {
        // Añade https:// si el usuario no lo ha escrito en la URL
        if (!url.startsWith("http://") && !url.startsWith("https://")) {
            url = "https://" + url;
        }

        // Si la URL no es válida, avisa y no la añade
        if (!urlValida(url)) {
            alert("La URL no es válida");
            return;
        }

        // En caso de ser válida, pintamos la URL con su título
        pintarLink(titulo, url);

        // Guardado en localStorage
        const links = leerLinks();
        links.push({titulo, url});
        guardarLinks(links);

        // Vaciar inputs
        linksTitulo.value = "";
        linksUrl.value = "";
    }
}

// Al hacer click en el botón se añade el link
linksBoton.addEventListener("click", añadirLink);

// Pintar lo guardado al abrir o recargar la página
leerLinks().forEach(link => pintarLink(link.titulo, link.url));