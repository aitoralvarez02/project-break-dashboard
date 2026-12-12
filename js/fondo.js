// Función para elegir imagen al azar e incluirla de fondo
const totalFondos = 15;

function cambiarFondo() {
    const numero = Math.floor(Math.random()*totalFondos) + 1;
    const ruta = `./assets/img/fondo${numero}.jpg`;
    document.body.style.backgroundImage = `url('${ruta}')`;
}

cambiarFondo();
setInterval(cambiarFondo, 15000);