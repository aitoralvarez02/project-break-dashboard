# Dashboard

Proyecto relacionado con el primer Project Break del bootcamp "Desarrollo con IA" de The Bridge. Contiene un dashboard personal con un reloj, un generador de contraseñas, un almacén de enlaces y una página meteorológica.

Puedes verlo aquí: https://aitoralvarez02.github.io/project-break-dashboard/

![Dashboard](assets/captura.jpg)


## Qué hace

- El reloj muestra la hora, la fecha y una frase que cambia según la hora del día.
- El generador crea contraseñas de entre 12 y 50 caracteres con mayúsculas, minúsculas, números y símbolos, y se pueden copiar con un botón.
- En links puedes guardar tus enlaces y borrarlos. Se quedan guardados aunque cierres el navegador.
- El tiempo enseña el tiempo actual y la previsión por horas de Madrid.

Además, el fondo va cambiando cada 15 segundos.


## Tecnologías

Está hecho con HTML, CSS y JavaScript. Los datos del tiempo vienen de WeatherAPI, y los links y la clave se guardan en el `localStorage` del navegador.


## Instalación

```bash
git clone https://github.com/aitoralvarez02/project-break-dashboard.git
```

Abre la carpeta en VS Code y lanza `index.html` con Live Server. Si abres el HTML con doble clic, el JavaScript no carga porque usa módulos.


## Uso

Todo funciona nada más abrirlo, salvo el tiempo, que necesita una clave de [WeatherAPI](https://www.weatherapi.com/). Es gratis, solo hay que registrarse. Pégala en la página del tiempo y dale a guardar. Se queda guardada en el navegador, así que solo hay que ponerla una vez.


## Estructura de carpetas

El archivo principal es `index.html`, que junta las cuatro funcionalidades en una sola página. Cada una tiene además su propio HTML: `reloj.html`, `password.html`, `links.html` y `tiempo.html`.

```
├── index.html
├── reloj.html, password.html, links.html, tiempo.html
├── instrucciones.md
├── css/
├── js/
└── assets/
```

Las instrucciones detalladas que se han seguido para hacer el proyecto están en [instrucciones.md](instrucciones.md).
