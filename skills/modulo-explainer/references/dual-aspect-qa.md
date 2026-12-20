# Diseño en dos formatos y revisión de lectura (`readcheck`)

Todo video hecho con `modulo-explainer` tiene que pasar `core/render/readcheck.mjs` antes de entregarse.

## 1. Coordenadas de la zona segura
`ExplainerStage` te da `st.W`, `st.H`, `st.isPortrait` y `st.safe`:

| Formato | Resolución | `st.safe.left .. right` | `st.safe.top .. bottom` | Acomodo principal |
| --- | :---: | :---: | :---: | --- |
| **`16:9`** | `1920 × 1080` | `96 .. 1824` (`w: 1728`) | `72 .. 988` (`h: 916`) | Dos columnas, gráfica o mapa panorámico, subtítulo abajo y barra de capítulos |
| **`9:16`** | `1080 × 1920` | `72 .. 1008` (`w: 936`) | `140 .. 1700` (`h: 1560`) | Pila vertical (título → tarjeta visual principal → chips con cifras → subtítulo arriba de los 220px de abajo que tapa la interfaz de Shorts) |

## 2. Qué revisa `readcheck.mjs` en automático
1. **Cero errores de JS**: Falla de inmediato si hay una excepción sin atrapar o si falta un import de módulo ES.
2. **Nada pegado a las orillas**: Cada caja de texto que no es decorativa (`alpha >= 0.45`), ya proyectada con la cámara activa, debe quedar al menos `14px` adentro de las orillas del lienzo.
3. **Cero textos encimados**: El área que se cruza entre dos cajas, dividida entre el área de la caja más chica, no puede pasar de `32%` (no cuenta los sellos `stamp` inclinados que se enciman a propósito).
4. **Ni en blanco ni congelado**: Revisa la desviación estándar en escala de grises (`minPixelStd >= 4.5`) y el cambio de movimiento entre cuadros (`maxMotionDiff >= 1.2`).
