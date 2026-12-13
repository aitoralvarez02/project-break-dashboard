// Importar las plantillas comunes y pintar la cabecera y el pie de página
import {headerTemplate, footerTemplate} from './templates/template.js';

const header = document.querySelector('header');
header.innerHTML = headerTemplate;

const footer = document.querySelector('footer');
footer.innerHTML = footerTemplate;

// Marcar en el menú la página abierta (si la ruta acaba en "/", es el inicio)
const pagina = location.pathname.split("/").pop() || "index.html";
const enlacesMenu = document.querySelectorAll(".menu-enlace");
enlacesMenu.forEach(enlace => {
    if (enlace.getAttribute("href") === "./" + pagina) {
        enlace.classList.add("activo");
    }
});

// Menú hamburguesa: el botón abre y cierra el menú
const menu = document.querySelector(".menu");
const menuBoton = document.querySelector(".menu-boton");
menuBoton.addEventListener("click", () => menu.classList.toggle("abierto"));