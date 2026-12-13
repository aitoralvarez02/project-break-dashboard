// Elementos del HTML: input de longitud de contraseña, botón y resultado
const contraseñaLongitud = document.querySelector("#contraseña-longitud");
const contraseñaBoton = document.querySelector(".contraseña-boton");
const contraseñaResultado = document.querySelector(".contraseña-resultado");
const contraseñaTitulo = document.querySelector(".contraseña-titulo");
// Caja del resultado y botón de copiar
const contraseñaCaja = document.querySelector(".contraseña-caja");
const contraseñaCopiar = document.querySelector(".contraseña-copiar");

// Posibles caracteres de la contraseña
const mayusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const minusculas = "abcdefghijklmnopqrstuvwxyz";
const numeros = "0123456789";
const simbolos = "!@#$%^&*()-_=+";
const caracteres = mayusculas + minusculas + numeros + simbolos;

// Carácter aleatorio de una cadena
function caracterAleatorio(cadena) {
    const indice = Math.floor(Math.random() * cadena.length);
    return cadena[indice];
}

// Generación de la contraseña
function generarContraseña(longitud) {
    let contraseña = "";

    // Incluimos un carácter de cada grupo
    contraseña += caracterAleatorio(mayusculas);
    contraseña += caracterAleatorio(minusculas);
    contraseña += caracterAleatorio(numeros);
    contraseña += caracterAleatorio(simbolos);

    // Incorporar los caracteres restantes
    for (let i = 0; i < longitud - 4; i++) {
        contraseña += caracterAleatorio(caracteres);
    }

    return contraseña;
}

// Validar y mostrar la contraseña
function mostrarContraseña(){
    const longitud = Number(contraseñaLongitud.value);
    if (!Number.isInteger(longitud)){
        alert("La longitud de la contraseña debe ser un número entero");
        contraseñaResultado.textContent = "";
        contraseñaTitulo.hidden = true;
        contraseñaCaja.hidden = true;
        contraseñaLongitud.value = 15;
    } else if (longitud < 12 || longitud > 50){
        alert("La longitud de la contraseña debe estar entre 12 y 50 caracteres");
        contraseñaResultado.textContent = "";
        contraseñaTitulo.hidden = true;
        contraseñaCaja.hidden = true;
        contraseñaLongitud.value = 15;
    } else {
        contraseñaTitulo.hidden = false;
        contraseñaCaja.hidden = false;
        contraseñaResultado.textContent = generarContraseña(longitud);
    }
}

// Incorporar evento de click para generar contraseña
contraseñaBoton.addEventListener("click", mostrarContraseña);

// Copiar la contraseña y avisar en el botón durante 1,5 segundos
async function copiarContraseña() {
    await navigator.clipboard.writeText(contraseñaResultado.textContent);
    contraseñaCopiar.textContent = "Copiada";
    setTimeout(() => contraseñaCopiar.textContent = "Copiar", 1500);
}

contraseñaCopiar.addEventListener("click", copiarContraseña);

// Al abrir la página ya hay una contraseña generada
mostrarContraseña();