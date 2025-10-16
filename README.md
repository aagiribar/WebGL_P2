# Pong en WebGL
## Agustín Alfonso González Iríbar

![Imagen del juego del Pong](assets/pong.png)

En este proyecto se realiza, utilizando ```WebGL```, un versión del clásico juego ```Pong```. En esta versión se renderizan dos rectángulos (rojo y morado) para representar a los jugadores y un rectángulo azul para representar la pelota. Los dos jugadores pueden moverse para intentar golpear la pelota y hacer que golpee la otra pared.

El objetivo de este proyecto es la renderización de objetos de diferentes dimensiones y la interactuación del usuario con estos.

## Acceso a la versión web

La versión web de este proyecto se encuentra en [este sandbox de codesandbox](https://qfkxhz.csb.app/).

El código se puede acceder desde [este enlace](https://codesandbox.io/p/sandbox/webgl-practica-2-qfkxhz).

## Ejecución del proyecto en local

Es posible descargar o clonar el repositorio y abrir el fichero ``index.html`` con un navegador web aunque es más recomendable seguir los siguientes pasos:

1. Descargar o clonar el repositorio

2. Descargar e instalar la version mas reciente de ``Node.js`` desde [este enlace](https://nodejs.org/en)

3. Para asegurar que la instalación se realizó correctamente utilizar los siguientes comandos en un terminal o símbolo del sistema:

```
node --version
npm --version
```

4. Una vez correctamente instalado ejecutar el siguiente comando desde un terminal o símbolo del sistema en el directorio o carpeta en el que se encuentre el proyecto:

```
npm install
```

5. Una vez termine el comando anterior ejecutar el siguiente comando desde el mismo terminal o simbolo del sístema:

```
npm run start
```

6. Una vez ejecutado este comando se observará en la consola algo parecido a esto:
```
> webgl_p2@1.0.0 start
> parcel ./src/index.html

Server running at http://localhost:1234
```

7. Abrir un navegador y, en la barra de direcciones, escribir ```localhost:1234```

8. Para terminar la simulación, pulsar la combinación de botones ```Ctrl + C``` en la consola donde se realizó el paso 5

## Controles del juego

``Jugador 1``: W (arriba), S (abajo)

``Jugador 2``: Flecha arriba (arriba), Flecha abajo (abajo)

El juego se puede pausar en cualquier momento pulsando la barra espaciadora. Una vez pausado se puede reanudar pulsando la misma tecla.

El juego continua hasta que alguno de los jugadores alcanza los 10 puntos. En ese momento, el juego se pausa mostrando un mensaje indicando al ganador. Se puede reiniciar el juego pulsando la barra espaciadora.