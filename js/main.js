// Importar las plantillas comunes y pintar la cabecera y el pie de página
import {headerTemplate, footerTemplate} from './templates/template.js';

const header = document.querySelector('header');
header.innerHTML = headerTemplate;

const footer = document.querySelector('footer');
footer.innerHTML = footerTemplate;