// Elementos del HTML donde se pinta la fecha, la hora y la frase
const relojHora = document.querySelector(".reloj-hora");
const relojFecha = document.querySelector(".reloj-fecha");
const relojFrase = document.querySelector(".reloj-frase");

// Función para incorporar un 0 delante si el número tiene una sola cifra
const ponerCero = numero => numero < 10 ? "0" + numero : numero;

// Función para obtener la frase en función de la hora
function obtenerFrase(horas, minutos){
    const tiempo = horas * 100 + minutos;
    if(tiempo > 0 && tiempo < 701){
        return "Es hora de descansar. Apaga y sigue mañana";
    } else if(tiempo > 700 && tiempo < 1201){
        return "Buenos días, desayuna fuerte y a darle al código";
    } else if(tiempo > 1200 && tiempo < 1401){
        return "Echa un rato más pero no olvides comer";
    } else if(tiempo > 1400 && tiempo < 1601){
        return "Espero que hayas comido";
    } else if(tiempo > 1600 && tiempo < 1801){
        return "Buenas tardes, el último empujón";
    } else if(tiempo > 1800 && tiempo < 2201){
        return "Esto ya son horas extras, ... piensa en parar pronto";
    } else {
        return "Buenas noches, es hora de pensar en parar y descansar";
    }
}

// Foto y actualización de la fecha, hora y frase
function actualizarReloj(){
    const ahora = new Date();
    const horas = ahora.getHours();
    const minutos = ahora.getMinutes();
    const segundos = ahora.getSeconds();
    const dia = ahora.getDate();
    const mes = ahora.getMonth() + 1;
    const año = ahora.getFullYear();

    relojHora.textContent = `${ponerCero(horas)}:${ponerCero(minutos)}:${ponerCero(segundos)}`;
    relojFecha.textContent = `${ponerCero(dia)}/${ponerCero(mes)}/${año}`;
    relojFrase.textContent = obtenerFrase(horas, minutos);
}

actualizarReloj();
setInterval(actualizarReloj, 1000);