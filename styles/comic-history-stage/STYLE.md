# Comedia de mapas con personajes chibi de caricatura histórica

**La guerra de la última zanahoria**

Un mozo de establo avisa que hay escasez. Dos ejércitos se lanzan sobre una sola zanahoria. El caballo se la come y lo coronan. Es un sketch original y ficticio. Su mapa exagera la costa del canal de la Mancha para que se lea mejor.

## Cómo dibujar el chiste

La puesta en escena se apoya en un establo animado, el campo y una figura solitaria. Deja la caricatura a sangre completa.

- Dibuja óvalos anchos color crema en `#FAF0E7`, ojos de puntito, una boca corta y un solo trazo negro limpio por brazo. Haz el abrigo más angosto que la cabeza. El bigote, la banda, la escarapela y el penacho identifican a quién habla a escala de mapa.
- Deja que las cejas y la boca cambien en un corte. Guarda los ojos grandes y blancos para el instante en que algo sale mal. Mantén el cuerpo quieto durante la respuesta.
- Pinta el establo en gris y café apagados, con una lucecita ámbar. El exterior pasa de pasto `#5DAA2A` a `#538B34`, con sombras del camino en `#646043`. Usa líneas delgadas en el fondo y contornos oscuros en el primer plano. Aplica el mismo grano con semilla en cada cuadro.
- Escribe los diálogos cortos en Comic Sans MS en negritas, con fuentes redondeadas locales de respaldo. Usa letras blancas con borde oscuro para los comentarios aparte. Pon las órdenes en un globo blanco con forma de mano. Registra el texto en el escenario con `st.drawText`.

## Hoja de tomas

| Tiempo | Imagen y ritmo |
| --- | --- |
| 0–4.5 s | Muestra la zanahoria, al oficial, a su ayudante y al caballo antes de que alguien hable. La cámara se acerca con “Guard it!” (“¡Cuídenla!”) en 2.5 s. |
| 4.5–9.5 s | Corte a una vista desde arriba. Dibuja el frente rojo en 5.2 s y el frente azul en 6.4 s. Cambia el objetivo por la zanahoria en 7.8 s. |
| 9.5–14 s | Corte al camino del pueblo. Haz marchar a los dos bandos. Pasa el gesto de señalar de izquierda a derecha en la respuesta. |
| 14–18.5 s | El caballo baja la cabeza al plato. Haz coincidir las migajas con la boca abierta en 15.6 s. Acércate de golpe al oficial pasmado en 16.5 s y sostén la toma para el “Oh.” |
| 18.5–24 s | La cámara se aleja hasta las banderas y la línea de tiempo. Deja caer la corona en 20.5 s. Los dos oficiales hacen una reverencia cuando llega la respuesta. |

## Cómo reusarlo y qué revisar

La demo dura 720 cuadros a 30 fps. `shots` elige una función de dibujo y le pasa el tiempo local. La lista de eventos del escenario usa segundos absolutos para el mezclador sin conexión y para la música de fondo `editorial_pulse`. El HTML dibuja la imagen y expone los metadatos de las señales.

El mapa horizontal pone a los comandantes en costas opuestas. El vertical los apila arriba y abajo de la ruta. En la toma de la mordida, el formato vertical pasa a los dos hombres al frente de la mesa para que sus caras se sigan viendo debajo del plato. Si mueves al oficial de la izquierda, ajusta `panX` y `panY` al mismo tiempo. La cámara termina en sus ojos.

Usa el servidor estático del repositorio y abre `/styles/comic-history-stage/demo/index.html`. Elige `?aspect=9:16` para el formato vertical. En modo de captura usa `window.seekTo(t)` para sacar cuadros fijos que se puedan repetir. Buenos momentos para revisar: 1.3, 8.5, 10.7, 15.9, 17.6 y 22.5 segundos. Revisa las colitas de los globos de diálogo, las dos puntas de flecha, el contacto de la mordida, el acercamiento y el espacio libre de la corona.
