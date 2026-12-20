# Exhibición 3D de monumentos y columnas de datos

Una figura humana marca la escala sobre una plaza con piso de losetas. La cámara recorre seis estatuas junto a una carretera y luego sigue el mismo ranking subiendo por una fila de torres de vidrio azul. Los vehículos que pasan, los cambios de punto de vista y las banderitas muestran el tamaño de cada estatua antes de que se lean los números.

La secuencia de las torres aplica un tratamiento de retrato a los mismos seis monumentos.

## Lista de tomas

| Tiempo a 30 fps | Cuadros | Indicación |
| --- | --- | --- |
| 0–3.6 s | 0–107 | Aléjate de la figura de 176 cm. Pon texto blanco sobre una placa negra flotante y haz pasar letras amarillo intenso por el primer plano. |
| 3.6–9.2 s | 108–275 | Corte a la carretera. Pasa junto al Buda Amitabha de 42 m, el Confucio de 67 m y la Estatua de la Libertad de 93 m mientras el lente sube. |
| 9.2–15.2 s | 276–455 | Corte de regreso a una vista más abierta. Sigue junto al Ushiku de bronce, el halo dorado de Guanyin y el Laykyun Sekkya dorado. Deja que el tráfico cruce por el borde de abajo. |
| 15.2–20.4 s | 456–611 | Corte por encima de las nubes. Vuelve a recorrer el ranking en torres de losetas con retratos esculpidos, banderas de cada país y números con borde dorado. |
| 20.4–24 s | 612–719 | Invierte el ángulo de la vista y acércate al líder de 115 m. Deja que la cámara se asiente mientras las banderas siguen moviéndose. |

## Dirección de arte

- Ilumina el frente izquierdo de las figuras con una luz principal direccional cálida. Usa un relleno frío de cielo y una luz de contorno trasera para separar el bronce oscuro, la piedra clara, el cobre oxidado y el oro. Conserva las sombras de contacto y la cuadrícula del piso que se pierde a lo lejos.
- Empieza con un horizonte cian pálido `#DDF9FA`, un pavimento frío cerca de `#899FB2` y una placa negro azulado cerca de `#10151D`. Combina las cifras y nombres blancos con títulos amarillos cerca de `#F9D525`. Dale al texto del primer plano un borde oscuro en relieve.
- Usa un fondo de naranja a rojo detrás del retrato de cada torre. Deja la pestaña azul del país dentro del retrato, el nombre sobre el dintel negro y el número sobre el vidrio. La unidad va en amarillo. Las banderas y el número se mueven con cada edificio.
- Usa la pista `editorial_pulse`. La lista de eventos del escenario marca el golpe del título, los cortes y la campanita del final.

## Datos y geometría

El arreglo `entries` en [demo/index.html](demo/index.html) une cada escultura con su país, su bandera, los metros que se muestran y su lugar en la plaza. Los números copian los cuadros de referencia para hacer una comparación visual. Pueden contar el pedestal de distintas maneras. Si quieres un ranking basado en hechos, revisa las alturas con un mismo criterio de medición antes de cambiar los datos.

La plaza usa una unidad de escena por cada diez metros, medida desde la base del modelo hasta su punto más alto. La figura del inicio tiene su propia escala de cámara. Las torres comparten un tronco de 16 unidades debajo de la parte que se compara y suben 0.077 unidades por metro. Compara la altura de los techos y los números impresos. La capa de nubes tapa la base.

Arma cada retrato a partir de la geometría terminada con una cámara ortográfica. La demo guarda estas seis vistas en caché al arrancar. El vidrio en losetas, las banderas, la textura de las superficies y las nubes se generan localmente. Las poses de la cámara, el tráfico y el movimiento de la tela dependen del tiempo del escenario que se pide.

## Encuadre y revisión

En horizontal, la cámara sigue varias figuras a lo largo de la plaza. En vertical, avanza más por la fila, va más lento en cada torre y acomoda el título en tres líneas. Las placas se proyectan desde los modelos y se desvanecen en los límites seguros. Registra cada texto en el readcheck del escenario.

Sírvelo desde la raíz del repositorio. Agrega `?aspect=16:9&capture=1` o `?aspect=9:16&capture=1` a la URL de la demo. Agrega `&safe=1` para ver las guías. Para revisar con seis cuadros fijos, toma los segundos 1.5, 5.2, 10.5, 14.6, 17.8 y 23.2. Revisa las siluetas de la corona y la antorcha, que se vea la carretera, que el texto no choque con nada, que las banderas estén bien sujetas y el contraste del número final.
