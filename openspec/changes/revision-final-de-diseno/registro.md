# C-17 · Revisión final de diseño

**Abierto el 29 de noviembre de 2026 en `feature/change_17`.** La rama parte del cierre de [C-16](../archive/2026-11-29-revision-de-contenido/registro.md), con los textos y fotos de revisión ya disponibles en el sitio local. Las decisiones de diseño se trabajan por secciones y se registran después de revisarlas con Franco.

## Navbar de arcilla crema

Franco eligió la barra crema para la navegación de escritorio tras compararla con la marrón y la anterior. Se integra con el camello de tela y textos uniformes, luz cálida en la sección activa y en hover o foco; conserva la navegación y el menú móvil. La tira del camello se separó en fotogramas individuales para evitar restos de los vecinos al levantar una pata. Se retiran el comparador y las variantes descartadas.

Tras comparar alternativas, Franco eligió que el camello empiece a caminar al hacer clic y la cortina cubra también la navbar. El inicio del barrido depende de la distancia: 5 %, 15 %, 25 %, 32 % y 40 % del trayecto para una a cinco casillas. La caminata por clic va al doble de velocidad que la primera prueba. El contenido visible en el destino sigue omitiendo sus animaciones de aparición.

Franco cerró el diseño desktop: más espacio en los extremos de la barra; luz activa más intensa con borde suavizado, que se apaga al partir el camello y enciende al llegar; hover con la iluminación sutil anterior. Se retira el preview de luces.

## Alcance acordado

- Revisar cómo se encadenan las secciones de la principal mediante el espaciado, los fondos y las transiciones. Ajustar la jerarquía tipográfica, los encuadres y el ritmo donde haga falta, sobre la [identidad visual acordada](../../../knowledge-base/11_identidad_visual.md).
- Afinar las interacciones ya diseñadas y revisar su comportamiento con rueda, teclado, toque y movimiento reducido. Mostrar cada variante en escritorio y celular.
- Retomar la integración visual de «Armá tu propuesta» y revisar la coherencia de las fichas con la principal. Mantener el muro horizontal de Galería elegido al cierre de C-16 como punto de partida.
- Continuar con las secciones que ya tienen contenido disponible. La portada espera las tomas horizontales y verticales. La aprobación editorial de contenidos y las fotos faltantes siguen registradas en C-16.

## Primera revisión · Entrada a El Parador

La inspección en Chromium a 1440 × 900 y 390 × 844 mostró que Presentación y la entrada de El Parador comparten fondo crema. En celular, la separación entre «Deslizá para recorrer» y la primera foto retrasa el inicio visual del recorrido. Conviene decidir juntos cuánto debe distinguirse el paso de una sección a otra antes de ajustar sus animaciones.

- **Continuidad.** Mantener el crema y acercar el titular, la indicación y la primera foto. Favorece una lectura corrida y da más peso a la imagen al entrar. El corte entre secciones será más sutil.
- **Capítulos.** Marcar el paso a El Parador con un cambio de tono y acercar la primera foto. Da una señal visual clara al empezar a explorar. El fondo siguiente tendrá que coordinarse con Instalaciones y Propuestas para que el cambio de color no se repita por inercia.

Cuando se retome esta comparación, se usará el mismo contenido y la misma foto en ambas variantes. Las decisiones sobre composición y movimiento siguen pendientes de revisión.

## Exploración de fondos

Franco prefirió empezar por el fondo de la página. Pidió conservar el protagonismo del contenido, con un tratamiento cálido y una animación discreta donde aporte algo. Se probaron tres variantes sobre capturas de la web actual, junto con el crema como referencia. Se comparan en Presentación y El Parador, y en Preguntas frecuentes, tanto en escritorio como en celular.

- **Papel de campo.** Textura fina estática sobre crema con variación tonal. Referencias de textura en [Paper Texture](https://dev.21st.dev/@paper-design/components/paper-texture) y en el [caso de Old Orchard Beach Campground](https://sidesea.com/case-studies/old-orchard-beach-campground/).
- **Curvas de nivel.** Trazos propios inspirados en la cartografía, concentrados en un borde. [Topography Background](https://21st.dev/@skyleen77/components/backgrounds-topography) y la [propuesta web de Yosemite](https://www.yosemite.com/wp-content/uploads/2023/05/March-16-2023-BOD-Presentation.pdf) sirvieron como referencias visuales.
- **Luz de tarde.** Lavados de color ámbar y oliva, con un recorrido suave que se activa a pedido en el comparador y se desactiva con movimiento reducido. Referencia de movimiento en [Grainient](https://www.reactbits.dev/backgrounds/grainient).

Las variantes viven en el comparador hasta que Franco elija una dirección.

Franco pidió probar los fondos sobre la web real y luego pidió sustituir las aproximaciones de CSS por los componentes originales. En desarrollo, `/?fondo=papel` activa el shader oficial Paper Texture 0.0.82 con su preset Default y colores crema/arena. La demo oficial es estática. `/?fondo=curvas` usa los shaders originales de Topography Background con sus parámetros de relieve y color terracota. El relieve cambia con el tiempo, se eleva bajo el cursor y forma ondas al hacer clic.

El controlador de Topography se adaptó a eventos nativos y resortes con los coeficientes de la demo para integrarlo en Astro. Paper utiliza el paquete vanilla original. Se conservaron las licencias y atribuciones y se retiraron las dos texturas de la aproximación anterior.

### Papel aprobado e integración de cabecera y pie

Franco eligió Papel como fondo principal y pidió conservar Curvas de nivel para una sección futura. `FondoPagina.astro` incorpora el papel por defecto en la principal y las fichas. Los motores y sus licencias viven ahora en `public/fondos/`. La alternativa `?fondo=curvas` sigue disponible en desarrollo.

Tras probar una cabecera transparente, blanca y una barra de opciones con papel, Franco eligió crema sólido para toda la cabecera y la barra de escritorio. En celular pidió retirar el logo y la franja completa, dejando únicamente las dos líneas del menú flotando a la derecha sobre el contenido. El contenedor fijo tiene altura cero, sin espacio reservado ni captura de eventos fuera del botón y del panel abierto. Se ajustó a cero el desplazamiento reservado por la cabecera en móvil. El desplegable conserva el fondo crema y su animación por capas. Se retiró el código que generaba una copia del papel para la barra.

Una máscara vectorial del paisaje deja ver el papel por el cielo del footer. El sol y la silueta del terreno comparten el recorte de la ilustración original tanto en escritorio como en celular. La imagen original permanece en el repositorio.

Se verificaron en Chromium las vistas de 1440 y 390 px, el papel por defecto, la barra, el footer y la apertura/cierre del menú móvil. `npm run verify` pasó las 45 pruebas.

### Referencias de comportamiento de navbar

Franco pidió comparar sitios con navegación horizontal visible. Se revisaron en Chromium a 1440 × 900 px, con desplazamiento hacia abajo y hacia arriba. Figma mantiene la cabecera blanca fija. Stripe permite que la cabecera salga con la portada. Allbirds muestra una barra flotante con margen respecto de los bordes. Apple, en MacBook Air, deja salir la navegación global y mantiene una barra contextual del producto. La web de Headroom.js demuestra la ocultación al bajar y la reaparición al subir. Esta investigación queda como referencia para la próxima decisión de Franco.

Fuentes consultadas el 29 de noviembre de 2026, [Figma](https://www.figma.com/), [Stripe](https://stripe.com/), [Allbirds](https://www.allbirds.com/), [MacBook Air](https://www.apple.com/macbook-air/) y [Headroom.js](https://wicky.nillia.ms/headroom.js/).

### Prueba de cabecera con papel y separación inferior

Franco pidió una variante de escritorio con el mismo papel en toda la cabecera y una línea inferior con sombra que marque el paso al contenido. La cabecera y la barra de opciones comparten el render del papel como fondo opaco. Tras revisarla, pidió reforzar la separación y achicar la cabecera. La línea usa tinta al 32 % y la sombra tinta al 18 %. El camello se redujo un 30 % y la altura base de la cabecera bajó de 112 a 96 px, con menos relleno arriba y abajo. En celular continúa el botón flotante de dos líneas con altura de cabecera cero.

### Comparación de materiales de cabecera

Franco pidió ampliar el camello un 10 % sobre su tamaño reducido. El máximo actual es 43,89 px. Se compararon cabecera crema con barra de opciones en papel y cabecera en papel con barra de opciones crema, a 1440 y 390 px. Luego se eligió la navegación flotante descrita debajo y se retiraron los parámetros de prueba de cabecera.

### Variante de navegación que se oculta

La navegación se probó con `?cabecera=oculta` y Franco pidió aplicarla a la página principal. Funciona directamente en `/`, con la barra crema de secciones y su camello. El logo y WhatsApp de la cabecera se ocultan y el contenedor tiene altura cero. La barra flota centrada a 34 px del borde superior. Se muestra al entrar y durante los primeros 96 px del recorrido. Después, se desliza fuera de pantalla al bajar y regresa al subir. Se acumulan 8 px de desplazamiento antes de cambiar de estado para filtrar movimientos pequeños.

Al integrarla, Franco pidió alargar la animación. El deslizamiento dura 650 ms y el cambio de opacidad 500 ms. Con movimiento reducido, el cambio es inmediato. El foco de teclado vuelve a mostrar la navegación. En celular se usa el control flotante y el panel existente. El comportamiento vive en `src/scripts/cabecera-oculta.ts` y se activa por el atributo `data-navegacion-flotante` de la principal. Se retiró la lectura de los parámetros `cabecera` y sus selectores de prueba.

Franco ajustó la interacción: al elegir una sección desde la navbar, esta debe permanecer visible durante el scroll del enlace y después de llegar. Se pausa la ocultación hasta detectar otra acción manual de rueda, toque, teclas de desplazamiento o arrastre de la barra de scroll. No se usa un temporizador de duración fija para distinguir ambos movimientos. Las pruebas de `tests/cabecera.test.mjs` cubren el desplazamiento por enlace y la vuelta al comportamiento manual.

La comprobación real detectó que Chromium puede actualizar `scrollY` antes de entregar un evento pasivo de rueda. Se conserva la última referencia medida en el scroll para no perder la dirección del primer gesto. Se comprobó en navegador la navegación por dos enlaces, la ocultación posterior con rueda y teclado y el cierre del menú móvil al elegir sección.

| Tarea | Test File | Layer | Safety Net | RED | GREEN | TRIANGULATE | REFACTOR |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Navbar visible al navegar por enlaces | `tests/cabecera.test.mjs` | Unidad y recorrido en navegador | 3/3 de navegación | Dos fallos de comportamiento antes del cambio | 3/3 nuevos casos | Rueda, teclado, toque y orden de eventos del navegador | Sin extracción adicional necesaria |

## Comparación y elección de márgenes laterales

Franco pidió comparar la principal con `/?margin:false`. Se probó mediante un componente temporal que quitaba el límite de ancho y los márgenes laterales exteriores de `#contenido`. Las ocho secciones llegaban a ambos bordes y conservaban el espaciado interno de textos, tarjetas y botones.

Se comprobó en Chromium a 1440 y 390 px: la versión original tenía 160 y 16 px de margen respectivamente; la variante tenía cero en ambos lados y no generaba desbordamiento horizontal ni errores JavaScript.

Franco aprobó aplicar el ancho completo a la principal con dos excepciones: **Propuestas** y **Galería** mantienen el contenedor y los márgenes originales en ambos costados. La franja de fotos continúa de borde a borde como antes. Se eliminó `PruebaMargenes.astro` y la lectura de `?margin:false`. El layout identifica la principal con `contenido-principal`; las fichas permanecen iguales. Verificación Chromium a 1440 y 390 px: seis secciones sin márgenes exteriores, las dos excepciones con 160/16 px por lado y sin desbordes ni errores JavaScript. El control geométrico falló antes de aplicarlo y pasó en ambos tamaños después.

## Previews del subtítulo de Actividades

Franco pidió quitar «Deslizá para recorrer» de Actividades y ubicar el subtítulo directamente sobre los nombres. En la primera ronda se prepararon **Discreta**, en DM Sans naranja de 18/16 px, y **Protagonista**, en Bricolage petróleo de 36/28 px. Se probaron sobre la página real, sin modificar el componente de producción. Esta ronda se revisó con las condiciones de la siguiente.

Para la segunda ronda, Franco pidió que «Actividades» fuera mayor y más notorio que los nombres, encima de la lista en escritorio y **encima de la foto en celular**. Se prepararon cuatro estilos, todos en tinta para comparar exclusivamente las letras: Bricolage Grotesque 800 con mayúscula inicial (64/46 px), Barlow Condensed 900 en mayúsculas (84/58 px), Archivo Black en minúsculas (60/44 px) y Kalam 700 manuscrita (72/52 px). Las ocho capturas se generaron a 1440 × 900 y 390 × 844 px con las fuentes realmente cargadas. Se verificó que cada titular supera el tamaño de los nombres, que respeta la ubicación correspondiente y que no hay texto cortado, desbordes ni errores JavaScript. Las fotos y los nombres mantienen su recorrido. La indicación de Instalaciones no se modifica.

Franco eligió **Bricolage con ese tamaño**, por lo que quedan confirmados el peso 800, la mayúscula inicial y la escala 64/46 px de las referencias. Se prepararon seis nuevas vistas, manteniendo exactamente la misma composición y cambiando únicamente el titular entre naranja `#A93B12`, petróleo `#00666A` y tinta `#252716`. Se verificaron a 1440 y 390 px, sin cortes, desbordes ni errores JavaScript. Luego eligió **tinta**.

La siguiente preview mantuvo Bricolage, escala y color aprobados, y centró «Actividades» sobre la columna de nombres en escritorio y sobre la foto en celular. Los nombres individuales siguieron alineados a la izquierda. Las dos capturas se verificaron midiendo el centro de las letras respecto de cada bloque (diferencia inferior a 1 px), conservando tamaño, separación y ausencia de desbordes.

Franco aprobó implementarla. `RecorridoParador.astro` ahora usa un único encabezado de Actividades y áreas de CSS Grid para colocarlo encima de los nombres en escritorio y de las fotos en celular, con Bricolage 800 y tinta. La escala mantiene los 64/46 px aprobados en 1440/390 px y se adapta a anchos intermedios y pequeños. Se retiraron la indicación de scroll de Actividades y sus estilos sin uso. Instalaciones y el script de animación no cambian.

La comprobación sobre la principal sin modificaciones de DOM pasó a 1440, 800, 390 y 320 px: centrado correcto, título mayor que cada nombre, sin cortes ni desbordes. Se verificaron el cambio de foto al scrollear, el foco gradual y el desplazamiento de la lista. Con movimiento reducido o JavaScript desactivado, el título precede a la grilla de las diez actividades. Evidencia: baseline de Parador 3/3; el control de navegador falló antes de la implementación por la indicación aún presente y pasó después en los cuatro tamaños y los dos modos alternativos.

### Ajustes de espacios y altura del recorrido

Franco pidió más separación bajo «El Parador» en escritorio, acercar «Actividades» al primer nombre y bajar el punto de fijación para evitar recortes. Se agregó margen inferior de 16 px al encabezado, se redujo el espacio de grilla de 20 a 10 px y se alinearon el título al final de su fila y la lista al inicio de la siguiente. El diagnóstico mostró que, a 1920 × 900 px, el marco fotográfico forzaba las filas: la foto comenzaba incluso antes de terminar el encabezado y el título quedaba a 130 px del primer nombre. Ahora la foto limita su ancho por el alto disponible, conserva 16:9 y cabe completa. El sticky baja 24 px respecto del anterior y adapta su alto para reservar espacio inferior. Instalaciones conserva sus variables originales y el script de scroll no se modifica.

En celular se cambió exclusivamente «Actividades» a naranja y al 80 % de su tamaño anterior (36,8 px a 390 px de ancho), se alineó la composición arriba para dejar 12 px bajo «El Parador» y se amplió la ventana a cinco nombres. El alto de renglón se adapta a la pantalla y el límite del marco incluye el espacio de esos cinco nombres.

Se comprobaron diez combinaciones de ancho y alto, desde 320 × 568 hasta 1920 × 900, incluyendo escritorios de 600 y 540 px de alto: fotos y listas dentro de la vista, sin desbordes ni errores JavaScript. Se revisaron capturas de escritorio ancho y de dos tamaños de celular. El control de regresión falló antes del ajuste por la distancia excesiva en escritorio ancho y pasó después; baseline de Parador 3/3. También pasaron el cambio de foto/foco/lista al scrollear y las alternativas de movimiento reducido y sin JavaScript.

### Restauración del ancho y marcos cuadrados en celular

Franco descartó el ajuste de las fotos al alto disponible porque reducía el marco y lo desplazaba visualmente. Se retiraron ese límite, el centrado del marco reducido y sus cálculos, conservando el sticky de escritorio aprobado. La foto vuelve a ocupar toda su columna en 16:9, alineada a su inicio.

En celular pidió marcos cuadrados y foco en la tercera de las cinco filas. Se usa 1:1 tanto en el recorrido como en la grilla alternativa, conservando las fotos actuales con recortes provisionales. La escena mide su alto real para que el cuadrado desplace la lista hacia abajo sin encoger la imagen. Si supera el alto de la pantalla, el sticky termina de subir los encabezados antes de fijarse, de modo que la foto y la lista queden accesibles.

La fila de foco se configura por CSS: índice 1 en escritorio e índice 2 en celular. `calcularTrasladoTitulos` mantiene la lista quieta al pasar por las primeras tres actividades y la desplaza después para conservar la activa en el centro; en el extremo final se limita el traslado para no dejar huecos. `tests/recorrido.test.mjs` cubre estos límites y conserva el comportamiento anterior de escritorio. Baseline de Parador 3/3, prueba nueva en RED antes de implementar la función y GREEN 2/2 después.

Se verificó en Chromium a 1440/1920 × 900, 1366 × 768, 390 × 844/667/568 y 320 × 568: ancho original y sticky de escritorio, foto cuadrada móvil a todo el ancho, lista quieta en índices 0/1/2, actividad del índice 3 en la tercera fila y último elemento sin huecos. Sin desbordes horizontales ni errores JavaScript. También se verificaron los marcos cuadrados en movimiento reducido y sin JavaScript, y se revisaron capturas móviles en dos alturas.

### Margen y activación del sticky de escritorio

Franco señaló que seguían faltando margen y espacio inferior en escritorio; confirmó que móvil estaba bien y debía conservarse. El diagnóstico reprodujo una separación de solo 0,8 px a 1920 × 900, y de −27 px a 1920 × 768, con la foto llegando a 794,6 px en una vista de 768 px. La escena seguía limitada a 688/624 px aunque su contenido natural era mayor, por lo que la grilla centrada anulaba visualmente el margen.

Se corrigió exclusivamente la composición de escritorio: altura natural, grilla alineada al inicio y 24 px efectivos bajo «El Parador». El alto medido ya disponible se usa también para reservar el recorrido de escritorio. El sticky se activa más tarde en el documento, con un tope máximo de 96 px que disminuye si lo necesita el bloque para dejar espacio al pie. No se reduce ni desplaza horizontalmente la foto.

El control de navegador falló antes por el margen ausente y pasó después en cinco tamaños de escritorio: 1920 × 900/768, 1440 × 900, 1366 × 768 y 1280 × 720. En todos se mantienen el ancho completo de columna, 24 px de margen real y la foto/lista dentro de la vista. Se compararon exactamente las posiciones, tamaños, tipografía, color, tope y filas de móvil contra la captura de geometría previa en 390 × 844/568 y 320 × 568: no cambiaron. Se revisaron capturas de escritorio ancho/bajo y estándar. Baseline de Parador y recorrido 5/5; sin desbordes horizontales ni errores JavaScript.

## Instalaciones: título y primera foto

Franco aprobó el resultado de Actividades y pasó a Instalaciones. Pidió eliminar la indicación de recorrido y reducir el espacio tras «Nuestras instalaciones». Se retiraron «Bajá para recorrer» y sus estilos sin uso. En escritorio, el título dejó de reservar el 58,5 % del ancho del contenedor: ahora ocupa el ancho de su texto. La separación con la primera foto se limita a 20–32 px, conservando el espacio entre fotos, sus tamaños y posiciones verticales. El recorrido horizontal se recalcula automáticamente con el ancho menor; Franco acepta que sea más corto porque añadirá fotos.

La medición previa encontraba huecos de 440 px a 1440 × 900 y de 746 px a 1920 × 900. Después del ajuste son 31,7 y 32 px respectivamente, sin variar las dimensiones de la primera foto (568,9 × 595,7 px). En celular se conserva el espacio horizontal anterior y se elimina la indicación. Baseline de Parador/recorrido 5/5, comprobación de navegador en RED antes del cambio y GREEN después; sin desbordes horizontales ni errores JavaScript.

Para el centrado, Franco pidió soluciones antes de implementarlo. Quiere conservar el efecto del fondo que pasa a ocupar toda la pantalla, pero evitar que el contenido quede demasiado abajo. La ventana anterior medía 688 px y comenzaba a 154 px en una vista de 900 px: el título quedaba centrado a 498 px y la primera figura a 531 px, frente al eje de la pantalla de 450 px. Se plantearon dos opciones: centrar desde el inicio sobre un eje común o interpolar suavemente hacia ese centro mientras el fondo entra en la vista, conservando después solo el movimiento horizontal. Franco eligió la segunda, implementada en el siguiente ajuste.

### Centrado progresivo de Instalaciones

Franco aprobó subir el título y las fotos de forma reactiva al scroll mientras el fondo entra en la vista. Además pidió duplicar el margen hasta la primera foto: pasó de `clamp(20px, 2.2cqi, 32px)` a `clamp(40px, 4.4cqi, 64px)` en escritorio. Los espacios entre las otras fotos no cambian.

La ventana de escritorio se centra respecto del viewport. Cada elemento conserva al entrar un desfase de su composición anterior, que se reduce con una interpolación suave y reversible durante el último 30 % de alto de pantalla antes de que el borde superior de la sección llegue arriba. Al alcanzar ese borde, el título y el centro de cada imagen coinciden con el centro de la pantalla. Los rótulos permanecen debajo de las imágenes y no desplazan ese eje. Los desplazamientos verticales individuales usan `translate`; el movimiento horizontal de la pista mantiene su transformación independiente. Se conserva la expansión aparente del fondo y el tamaño/proporción de las fotos. Móvil, movimiento reducido y grilla sin JavaScript no reciben esta animación.

La prueba en una resolución con imágenes aún sin cargar detectó medidas iniciales de alto cero. El observador de tamaño ahora incluye la pista y las figuras, además de la ventana, para recalcular la composición cuando cargan imágenes, tipografías o cambian los tamaños. Así se evita que una foto tarde en cargar y arranque con un desfase incorrecto.

Baseline de Parador/recorrido 5/5. Las dos nuevas pruebas de `calcularProgresoCentrado` fallaron antes de implementar su contrato y pasaron después junto a los casos previos; cubren límites, punto medio, suavizado y reversibilidad. Chromium comprobó inicio/mitad/final y vuelta atrás en 1440/1920 × 900, 1366 × 768 y 1280 × 720: los centros de las imágenes y el título coinciden con el eje de pantalla con menos de 1 px de diferencia, el margen está duplicado y las dimensiones se conservan. También se verificaron el último elemento horizontal, móvil sin centrado, movimiento reducido y ausencia de JavaScript, sin desbordes ni errores. Se revisaron capturas finales de 1440 y 1920 px.

Franco aprobó el resultado y lo definió como referencia de movimientos guiados por scroll para toda la página. Pidió opciones para dar más presencia a esta transición porque el tramo actual resulta corto. Se confirmó que el centrado usa el último 30 % del alto de pantalla durante la entrada (270 px en una vista de 900 px), con una parte solapada al movimiento horizontal. Se plantearon un tramo de entrada propio más largo, mayor recorrido vertical y un desfase leve entre título y fotos. La combinación recomendada para una próxima prueba es ampliar el tramo visible y aumentar moderadamente la amplitud, conservando tamaños y proporciones. Franco pidió previews separadas de las primeras dos alternativas; su elección sigue pendiente.

### Comparación local de dos entradas de Instalaciones

Se compararon dos pruebas mediante consultas, disponibles exclusivamente en desarrollo durante la revisión y retiradas tras elegir la segunda:

- `/?instalaciones=entrada`: reserva una fase fija de entrada de 60 % del alto de pantalla (540 px en 900 px de alto). El fondo petróleo completa una expansión vertical mientras el título y las fotos se centran. Durante esa fase no avanza la pista horizontal; después comienza su recorrido completo. Es la opción con más presencia y exige más scroll.
- `/?instalaciones=amplitud`: multiplica por 1,35 el desfase vertical existente, conservando el tramo natural de 30 % del alto de pantalla y el recorrido horizontal original. El punto final y las dimensiones de las imágenes no cambian. Es una variación más discreta y breve.

Ambos enlaces acercaban inicialmente la vista a la sección para facilitar la prueba. Durante esta comparación, la principal sin consulta conservaba la transición anterior. En móvil se mantuvo el recorrido aprobado en ambas variantes; tampoco se aplicaba la entrada especial con movimiento reducido. Los parámetros nunca activaron variantes en producción. La elección y su aplicación se registran a continuación.

Se extrajo una función pequeña para separar el avance vertical inicial del desplazamiento horizontal. Verificación: `npm run verify` sin diagnósticos de Astro, 54/54 pruebas; Chromium a 1440 × 900 y 390 × 844, reversibilidad, recorrido hasta la última imagen, ausencia de errores y desbordes, tamaños originales y alternativa con movimiento reducido. Se revisaron capturas de escritorio y móvil. Los controles geométricos admiten menos de 1 px de redondeo subpíxel del scroll.

| Comportamiento | Prueba | Baseline | RED | GREEN / triangulación |
| --- | --- | --- | --- | --- |
| Centrado previo al desplazamiento horizontal | `tests/recorrido.test.mjs` | 4/4 | Exportación nueva inexistente | 6/6; inicio, mitad, límite, avance horizontal, extremos y entrada cero |

No se realizaron commits, push ni merge.

### Aplicación de la segunda alternativa: subida más amplia

Franco eligió aplicar la opción 2 a la principal. La amplitud de subida pasa a `1.35` en el CSS de escritorio de Instalaciones. Conserva el tiempo de scroll, el centrado final, el recorrido horizontal y las dimensiones aprobadas. El diseño móvil sigue igual.

Se retiraron la lectura de `?instalaciones=…`, el acercamiento automático de las previews, los estilos de la entrada por etapas y el parámetro opcional del controlador. También se eliminaron la función y las dos pruebas específicas de la fase experimental descartada. La documentación de aquella comparación se conserva como historial; la guía visual refleja la alternativa elegida. No se agregan rutas ni dependencias.

Antes del cambio se capturó la geometría de la preview aprobada en 1440 × 900, 1366 × 768 y 390 × 844. La comparación con la principal falló correctamente porque su título aún tenía la amplitud anterior (661,94 frente a 678,74 px en la primera fase de 1440 px). Esta referencia permite comprobar la equivalencia al aplicar la opción elegida y verificar también sus tamaños y reversibilidad. El baseline de las pruebas de recorrido fue 6/6; quedan cuatro casos vigentes tras retirar los dos exclusivos de la variante descartada.

La comparación pasó después del cambio en las tres resoluciones: inicio, mitad, final y vuelta coinciden con la preview aprobada, con menos de 1 px de diferencia. Se conservan las dimensiones y el acceso a la última imagen horizontal, sin errores JavaScript ni desbordamiento de la página. La búsqueda en `src/` y `tests/` confirmó que ya no quedan activadores ni funciones de las previews descartadas.

`npm run verify`: 52/52 pruebas y 64 archivos revisados por Astro sin errores, advertencias ni sugerencias. `git diff --check` sin incidencias. Sin commits, push ni merge.

### Comparación histórica de fondos de Instalaciones — pruebas retiradas

Las variantes de esta ronda fueron retiradas tras elegir papel naranja. Las consultas y rutas de medios que se mencionan a continuación documentan la exploración y ya no activan pruebas; el estado vigente se registra en «Fondo definitivo de Instalaciones».

Franco pidió comparar inicialmente tres alternativas y luego sumó una segunda foto de paisaje, manteniendo las fotos del carrusel, los textos, los tamaños y la subida del 135 % ya aprobados:

- `/?fondoInstalaciones=paisaje`: foto `DSC_0028.jpg` de Paisaje, con copia web de 1600 px, desenfoque de 4 px y capa oscura del 43 %. La primera versión usaba `IMG_9293.HEIC` con 14 px de desenfoque; Franco pidió reducirlo a 4 px y después reemplazar la foto por `DSC_0028`. Los originales se conservan.
- `/?fondoInstalaciones=paisaje2`: foto `DSC_0080.jpg` de Paisaje, con el mismo tamaño de derivado, desenfoque de 4 px y capa oscura del 43 %, para comparar las dos fotografías con idéntico tratamiento.
- `/?fondoInstalaciones=curvas`: render estático de Topography original, con base petróleo y curvas crema a una intensidad del 14 %, sin animación propia.
- `/?fondoInstalaciones=papel`: render estático de Paper Texture, con el mismo preset usado en el fondo general, teñido en petróleo `#00666A` y sombras `#004B4F`.
- `/?fondoInstalaciones=papel2`: misma textura, preset y semilla de `papel`, teñida con el naranja de la paleta `#A93B12` y sombras `#7F2C0D`. Se conservan los textos crema, el carrusel y sus movimientos para comparar únicamente el color del papel.

Durante esta comparación, la prueba estuvo aislada en `PruebaFondosInstalaciones.astro`, incluida únicamente en desarrollo. La principal sin consulta conservaba su fondo sólido. Cada enlace acercaba inicialmente al visitante a la entrada de Instalaciones; el fondo decorativo permanecía independiente de la pista horizontal y no capturaba interacciones. Las cinco imágenes sumaban unos 884 KiB y solo se solicitaba la correspondiente a la variante elegida. No se agregaron dependencias.

La revisión móvil detectó que el recorte encapsulado de la ventana dejaba una franja de color sólido al pie. La preview se ajustó para que el fondo llegara a los bordes del viewport y recortara el conjunto al límite de la sección. El override estuvo limitado a las variantes y no modificaba el componente base. En esa etapa todavía no había una alternativa aprobada.

Verificación: el control inicial falló al no existir todavía el activador de las variantes; luego pasó para las tres opciones y la principal en 1440 × 900 y 390 × 844. Se comprobaron cargas de imagen, geometría respecto del fondo anterior, cobertura del fondo en celular, acceso a la última foto, ausencia de errores JavaScript y desbordes. Se revisaron las capturas de ambas versiones. `npm run verify`: 52/52 pruebas y 65 archivos Astro sin diagnósticos. `git diff --check` sin incidencias. El carrusel de comparación en el chat contiene capturas comprimidas (unos 386 KiB); los enlaces permiten probar el scroll real. No se realizaron commits, push ni merge.

Tras reemplazar la foto de `paisaje` y añadir `paisaje2`, se verificaron las dos en 1440 × 900 y 390 × 844: carga del archivo correcto, desenfoque de 4 px, capa oscura del 43 % y ausencia de errores JavaScript y desbordes. Se revisaron capturas y se actualizó el registro de fuentes. El carrusel de la primera ronda conserva sus capturas históricas; los enlaces de revisión muestran las fotografías vigentes.

Franco pidió después `papel2` en naranja. Se generó con el shader original a 1600 × 1000, como la versión petróleo, y se exportó a WebP (unos 138 KiB). La nueva variante se revisó en 1440 × 900 y 390 × 844: archivo correcto, sin desenfoque añadido, errores JavaScript ni desbordes. No cambia la principal ni implica una elección definitiva de fondo. Sin commits, push ni merge.

### Fondo definitivo de Instalaciones

Franco aclaró que la elección definitiva es el **papel naranja**, la anterior variante `papel2`, y pidió descartar todas las otras variantes. El render aprobado se conserva en `public/fondos/papel-naranja.webp`, con el mismo archivo y aspecto de la prueba. Se integró la capa decorativa en el CSS de `RecorridoParador.astro`, sin script nuevo ni overrides `!important`. Cubre la vista durante el sticky y queda recortada a la sección, sin modificar fotos, márgenes, tamaños ni la subida del 135 %.

El acento naranja claro de «instalaciones» pasó a un petróleo claro, mezclando el 24 % del petróleo de la paleta con el 76 % de blanco (`color-mix`), aproximadamente `#C2DADB`. «Nuestras» y los rótulos siguen en crema. La mezcla conserva la sutileza y el contraste sobre el papel naranja.

Se eliminaron `PruebaFondosInstalaciones.astro`, su importación y render condicional, la lectura de `?fondoInstalaciones`, el acercamiento automático y los cinco archivos de la carpeta de previews. Solo se conserva el papel elegido con su nombre definitivo. Los originales de fotos y los recursos globales de curvas de nivel se conservan; no pertenecen a las variantes descartadas de esta sección. La guía visual y las fuentes reflejan el estado aprobado; esta sección mantiene el historial de comparación.

Validación de la integración: baseline de recorrido 4/4; la comprobación inicial de navegador falló antes de existir el papel definitivo en la principal. `npm run verify` pasó con 52/52 pruebas y 64 archivos Astro sin diagnósticos. Tras la aclaración del color, se verificaron de nuevo el papel naranja y el acento petróleo claro en 1440 × 900, 1366 × 768 y 1280 × 720, junto con celular a 390 × 844, movimiento reducido y ausencia de JavaScript. El recorrido mantiene los tamaños y márgenes, centra las imágenes, es reversible y permite llegar a la última foto, sin errores ni desbordes. Se revisaron capturas de escritorio y celular. No quedan referencias a los activadores ni a los medios descartados en `src/` o `public/`. `git diff --check` sin incidencias. Sin commits, push ni merge.

### Comparación histórica de parallax en Instalaciones — pruebas retiradas

Las consultas y el montaje de comparación descritos a continuación son históricos y ya no activan variantes. Franco eligió foco para la principal; el estado vigente se registra en «Parallax con foco integrado».

Franco pidió comparar dos adaptaciones del comportamiento de [Horizontal Parallax](https://www.framer.com/marketplace/components/horizontal-parallax/), conservando marcos verticales, cuadrados y horizontales. Se implementaron como pruebas locales, sin activar el efecto en la principal normal:

- `/?parallax=interior`: el marco mantiene su tamaño y posición del recorrido aprobado. La foto interior tiene un margen extra de imagen del 38 % en escritorio y del 32 % en celular; su desplazamiento horizontal va en sentido contrario al avance de la tira, según su posición respecto del centro. El desplazamiento máximo es del 17 % del ancho del marco en escritorio y del 14 % en celular, siempre menor al sobrante de imagen disponible. Estos valores reemplazan a la primera prueba, que resultó demasiado sutil.
- `/?parallax=foco`: mismo movimiento interior, más una ampliación uniforme de hasta el 10 % del marco al acercarse al centro, o del 7 % en celular. La curva suaviza la entrada y salida del foco. El rótulo acompaña el borde inferior para conservar su separación de la imagen ampliada.

Ambas mantienen el papel naranja, el texto petróleo claro, los marcos originales, la longitud del recorrido y el centrado anterior. Cada enlace acerca la vista a la entrada de Instalaciones. Con movimiento reducido se muestra la imagen original, sin parallax ni ampliación; sin JavaScript se mantiene la grilla original.

La prueba está aislada en `PruebaParallaxInstalaciones.astro` y `prueba-parallax-instalaciones.ts`, importados únicamente en desarrollo. En esta comparación, una copia decorativa de la foto se desplaza sobre el original: este conserva sus medidas y su texto alternativo, por lo que no altera el controlador ni la geometría del recorrido. La copia queda oculta para lectores de pantalla y utiliza los mismos recursos de imagen. Se espera a su decodificación antes de mostrarla; si falla, permanece visible el original. Las medidas se recalculan al cambiar el tamaño. La actualización se agrupa por cuadro y corrige el desfase con la pista para evitar depender del orden de los callbacks de scroll. No se agregaron dependencias. Este montaje de comparación se revisará al elegir una alternativa.

Validación inicial: baseline de 4/4 pruebas de recorrido. Los cinco casos nuevos de la función de movimiento fallaron antes de existir el módulo y pasaron después: centro, simetría, límites del recorte, foco, amplitud móvil y medidas aún no disponibles. `npm run verify`: 57/57 pruebas, 67 archivos Astro sin diagnósticos. Chromium comprobó las dos variantes y la principal en 1440 × 900 y 390 × 844, proporciones y dimensiones conservadas, contramovimiento, reversibilidad, foco central, rótulos libres, cobertura de los marcos sin bordes vacíos, acceso a la última foto y ausencia de errores y desbordes. También se verificaron movimiento reducido y ausencia de JavaScript. Se revisaron capturas de escritorio y celular. Ninguna variante está aprobada todavía; no se modifica la identidad visual vigente. Sin commits, push ni merge.

#### Ajuste de visibilidad tras la primera revisión

Franco indicó que no percibía ningún efecto en las dos rutas. Se inspeccionó su pestaña real: el efecto estaba activo, sin movimiento reducido, en una vista de 376 × 523. Un scroll manual de unos 355 px producía apenas 6 px de cambio en el encuadre interior. Los controles anteriores verificaban la existencia del movimiento, pero su amplitud era insuficiente para la comparación visual buscada.

Se aumentaron los valores a los indicados arriba y se normalizó el desplazamiento con el ancho visible del viewport, sin sumar el ancho de la foto al divisor. El mayor recorrido exige más margen de imagen y, por lo tanto, un recorte mayor; las proporciones de los marcos siguen intactas. La copia decorativa solicita una resolución acorde al recorte y a la ampliación máxima para evitar perder nitidez. La preview acerca inicialmente a la primera imagen dentro del recorrido horizontal, en lugar de dejar la vista antes de que empiece. También se recalcula al volver a la página y se conservan los listeners cuando el navegador guarda la página en su caché de navegación.

Baseline de 9/9 casos relacionados. Los nuevos valores y un caso de recorrido móvil visible fallaron antes del ajuste y pasaron después: 10/10 casos relacionados y 58/58 en `npm run verify`, con 67 archivos Astro sin diagnósticos. El caso nuevo comprueba un desplazamiento de 42 px entre ambos lados de la mitad central de una vista de 390 px con un marco de 300 px, además de mantener el control de bordes vacíos para distintos anchos.

Se comprobó con scroll manual en el navegador del usuario, a 376 × 523 y 1440 × 900: la foto de Habitaciones pasó de aproximadamente +42 a −25 px en el recorrido móvil; en escritorio la primera foto pasó de −18 a +36 px. Se observó la ampliación de foco, se conservaron la cobertura de las imágenes y la separación de los rótulos y se guardaron capturas de ambas vistas. El navegador quedó en su tamaño móvil original. En esa revisión, las rutas conservaban sus nombres y la principal sin consulta seguía igual.

### Parallax con foco integrado

Franco aprobó foco y pidió descartar las demás pruebas. Se integraron los valores comparados en el controlador existente de `recorrido-parador.ts`, con el cálculo puro en `parallax-instalaciones.ts`. Cada figura tiene una base de medidas estable, un marco ampliable y una única imagen con desplazamiento interior. La base sin transformar permite conservar el centrado de entrada y la proporción de las fotos. El rótulo sigue el borde inferior del marco y la resolución solicitada de cada foto contempla el recorte y la ampliación.

Se retiraron `PruebaParallaxInstalaciones.astro` y `prueba-parallax-instalaciones.ts`, la lectura de `?parallax`, el desplazamiento automático de entrada y las copias decorativas del montaje de comparación. No se añaden dependencias ni otro controlador de scroll. El papel naranja, el acento petróleo claro, el recorrido y las proporciones aprobadas se conservan. Sin JavaScript o con movimiento reducido se muestran las fotos estáticas sin parallax ni ampliación.

Validación: baseline de 10/10 casos relacionados; RED al mover el contrato al módulo de producción todavía inexistente; GREEN con 10/10. `npm run verify` completo: 58/58 pruebas. Chromium comprobó la principal en 1440 × 900, 1366 × 768, 390 × 844 y 376 × 523: parallax y foco reversibles, proporciones conservadas, cobertura sin bordes vacíos, separación de rótulos, acceso a la última imagen, una imagen por figura, sin salto automático ni errores JavaScript. También se verificaron movimiento reducido y alternativa sin JavaScript, y se revisaron capturas de escritorio y celular. Sin commit, push ni merge.

#### Exploración histórica de rótulos — pruebas retiradas

Las comparaciones que siguen son históricas: Franco eligió Bree Serif con sombra cálida y todos los rótulos inferiores. Las consultas y el componente de pruebas fueron retirados; el estado vigente se registra en «Rótulos definitivos de Instalaciones».

Franco propuso alternar títulos debajo de los marcos y verticales a la izquierda, usando una captura de Casa Angelina como referencia de ubicación. Se discutirá la adaptación a Bricolage Grotesque y a la identidad de El Camello, con especial cuidado del espacio en celular. La composición, tamaños, color y tratamiento de los rótulos aún no están aprobados ni implementados.

#### Comparación de rótulos por fuera y sobre el borde

Franco pidió previews de las dos opciones. Se prepararon `/?rotulos=exterior` y `/?rotulos=borde`, aisladas en `PruebaRotulosInstalaciones.astro` y disponibles solo en desarrollo. La principal sin consulta conserva los rótulos anteriores. Las dos opciones usan Bricolage Grotesque 800, crema, mayúscula inicial y tamaño máximo de 44 px en escritorio; en la vista móvil de 390 px, unos 30 px.

En escritorio se alternan títulos debajo del marco y girados −90° a su izquierda. Exterior deja 16 px bajo la foto o 14 px al lateral; borde cruza el contorno inferior o lateral con la mitad del alto de letra. Se amplía el espacio entre fotos a 104–144 px para alojar el rótulo vertical sin reducir las imágenes. En celular todos los títulos son horizontales: una opción queda debajo y la otra cruza el borde inferior. Las dos conservan fotos, proporciones, fondo y parallax con foco.

Los rótulos se anclan al marco transformado para acompañar su ampliación; sin movimiento, se muestran debajo de cada foto. Cada ruta de comparación acerca al inicio de las fotos. Verificación en Chromium a 1440 × 900 y 390 × 844: fuente y peso reales, cuatro títulos completos, ubicación inferior/lateral correcta, reversibilidad, movimiento reducido y ausencia de errores. La principal normal conserva DM Sans y no se desplaza sola. Astro check: 67 archivos, sin errores, advertencias ni sugerencias. Se revisaron capturas de las dos opciones en ambos tamaños. No hay elección definitiva de rótulos ni cambios en la identidad aprobada; sin commit, push ni merge.

#### Rótulos montados: comparación de cinco tipografías

Franco eligió la posición **montada sobre el borde**, pero rechazó Bricolage para estos rótulos porque deben diferenciarse del titular. Pidió cinco letras distintas, todas en crema y sin contorno. La elección de posición queda registrada en la guía visual; la fuente y su integración definitiva en la principal siguen pendientes.

La comparación reutiliza `PruebaRotulosInstalaciones.astro`, con `?rotulos=borde&letra=...`:

| Consulta `letra` | Fuente y peso | Intención y contrapartida |
| --- | --- | --- |
| `dm-sans` | DM Sans 500 | Lectura limpia y coherencia con el cuerpo; menor personalidad propia. |
| `barlow` | Barlow Condensed 600 | Estrecha, deportiva y útil para nombres largos; más firme que las opciones livianas. |
| `outfit` | Outfit 400 | Geométrica y ligera, distingue el rótulo del titular; menos contraste de carácter que una manuscrita. |
| `kalam` | Kalam 400 | Manuscrita y cercana, aporta la mayor diferencia; exige más cuidado con nombres largos y contraste fotográfico. |
| `bree` | Bree Serif 400 | Remates suaves y carácter campestre; suma una voz tipográfica más marcada al sistema. |

Se conserva el tamaño máximo de 44 px en escritorio y aproximadamente 30 px en la vista de 390 px, con espaciado propio para cada familia. Las cinco variantes tienen relleno crema, sin trazo ni sombra. El título de la sección mantiene Bricolage 800. Escritorio alterna posición inferior y lateral; celular usa el borde inferior. Las imágenes y el parallax permanecen iguales, y la principal sin consulta conserva su presentación anterior.

DM Sans usa el recurso local existente. Las otras cuatro fuentes se consultan desde Google Fonts únicamente para esta comparación; se espera a la carga real antes de capturar. La fuente elegida se preparará como recurso local al integrar el diseño. No hay paquetes nuevos ni cambios en las tipografías globales aprobadas.

Verificación: Astro check sobre 67 archivos sin diagnósticos. Chromium comprobó las cinco variantes a 1440 × 900 y 390 × 844: fuente realmente cargada y peso correcto, crema exacto, ausencia de contorno y sombra, cuatro rótulos completos y anclados al borde, orientación, movimiento reducido, conservación de Bricolage en el titular y del parallax de las fotos, sin errores JavaScript. Capturas de las diez vistas revisadas. La principal normal no activa variantes ni salta a la sección. Sin commit, push ni merge.

#### Outfit y Bree Serif: sombras, contornos y relieve

Franco acotó las candidatas a Outfit y Bree Serif y pidió más variantes, levantando la restricción de sombras y contornos. Se prepararon seis tratamientos en `?rotulos=borde&estilo=...`, conservando el relleno crema, los tamaños, las posiciones y el recorrido de las fotos:

| Consulta `estilo` | Tratamiento | Ventaja y contrapartida |
| --- | --- | --- |
| `outfit-suave` | Outfit 500 con sombra difusa oscura | Separa la letra de las fotos con poca decoración; tiene menos carácter propio. |
| `outfit-contorno` | Outfit 600 con contorno petróleo de `0.055em` | Borde definido y relación con la paleta; más gráfico que la sombra suave. |
| `outfit-relieve` | Outfit 700 con sombra sólida petróleo escalonada | Firme y recreativo; compite más con las imágenes. |
| `bree-suave` | Bree Serif 400 con sombra cálida difusa | Mantiene sus remates visibles sin endurecerlos; efecto más sutil. |
| `bree-contorno` | Bree Serif 400 con contorno petróleo de `0.075em` y sombra leve | Carácter de cartel y lectura definida; mayor peso visual. |
| `bree-retro` | Bree Serif 400 con borde tostado y relieve sólido tostado/petróleo | Campestre y expresivo; la opción más decorativa de esta familia. |

Se consultaron los archivos reales de Outfit 500, 600 y 700 para evitar simular el peso. Se usa `paint-order: stroke fill` para conservar el relleno de los glifos al aplicar contornos. La composición final y la fuente siguen pendientes; la principal sin consulta permanece igual. Las consultas tipográficas anteriores se conservan como comparación y no activan estos efectos.

Validación: Astro check sobre 67 archivos sin diagnósticos. Chromium verificó las seis variantes a 1440 × 900 y 390 × 844: fuente y peso efectivamente cargados, relleno crema, sombra y contorno correspondientes, cuatro rótulos completos con espacio para el efecto, anclaje al marco, reversibilidad, movimiento reducido y conservación del título Bricolage y el parallax, sin errores JavaScript. Se sincronizó la marca de fuente lista con el acercamiento inicial de la preview y se esperó la geometría real del recorrido en las comprobaciones para evitar capturar cuadros intermedios. Capturas de las doce vistas revisadas; principal normal intacta. `git diff --check` sin incidencias. Sin commit, push ni merge.

### Rótulos definitivos de Instalaciones

Franco aprobó la cuarta opción de la última ronda: **Bree Serif con sombra cálida**, pero pidió todos los nombres en el borde inferior, en escritorio y celular. Se integró Bree Serif 400 en crema, sin contorno, conservando el tamaño, el interlineado, el espaciado y la sombra de la preview. Todos los nombres son horizontales. Cada rótulo empieza 16 px después del borde izquierdo y cruza el borde inferior por la mitad de su altura de línea.

El controlador existente calcula el desborde horizontal y vertical del marco al ampliarse; CSS usa esas medidas para anclar el rótulo sin añadir otro controlador de scroll. El texto no altera las medidas ni el centrado de la foto. Las proporciones, imágenes, fondo y parallax se conservan. Las separaciones siguen las de la principal, sin la reserva lateral que las previews necesitaban para títulos verticales. En la grilla sin movimiento se reserva espacio inferior para los rótulos y sus sombras.

Se guardaron `bree-serif-latin-400.woff2` (10.348 bytes) y su licencia SIL OFL en `public/fuentes/`, y se añadió un token de fuente específico para estos rótulos. El titular sigue en Bricolage y el cuerpo en DM Sans. Se retiraron `PruebaRotulosInstalaciones.astro`, su montaje condicional, las consultas `rotulos`, `letra` y `estilo`, los acercamientos automáticos y las declaraciones remotas de fuentes de las pruebas. La principal usa directamente el diseño aprobado, también sin JavaScript y con movimiento reducido.

Validación: baseline de 10/10 pruebas relacionadas. Antes de implementar, la comprobación de navegador falló porque la principal seguía usando DM Sans; después pasó con la fuente local y el diseño aprobado. `npm run verify` completo: 58/58 pruebas y tipos sin diagnósticos. Chromium comprobó 1440 × 900, 1366 × 768, 390 × 844 y 376 × 523: los cuatro nombres horizontales cruzan el borde inferior y acompañan el foco, conservan la sombra cálida y el relleno crema, permanecen completos al recorrer sus fotos y funcionan al volver hacia atrás. Se verificaron movimiento reducido y ausencia de JavaScript. Se bloquearon Google Fonts y Gstatic durante la prueba para comprobar que la fuente se sirve localmente; no hubo solicitudes externas de fuentes ni errores JavaScript. Capturas de escritorio y celular revisadas. No quedan activadores de rótulos de prueba ni estilos de fuentes remotas en `src/`. `git diff --check` sin incidencias. Sin commit, push ni merge.

| Tarea | Comprobación | Base | RED | GREEN | Casos | Refactor |
| --- | --- | --- | --- | --- | --- | --- |
| Integrar rótulos definitivos | `tmp/c17-rotulos-definitivos.cjs` (fuera del repo), navegador | 10/10 relacionados | DM Sans en la principal | Cuatro tamaños y alternativa sin JS | Cuatro fotos, ida/vuelta y movimiento reducido | Retiradas previews y ajuste de centrado ya innecesario; controles verdes |

### Prueba de Propuestas con tarjetas apiladas

Franco pidió comparar el recurso [Scroll Stack de React Bits](https://reactbits.dev/components/scroll-stack) en otra ruta. Se creó **`/pruebas/propuestas-stack/`**, que muestra las tres propuestas actuales y continúa hacia Nosotros para revisar la salida del recorrido. La principal conserva el acordeón anterior. La prueba no cambia el catálogo, los textos, las fotos ni los destinos de «Ver más».

Se adaptó el comportamiento del [componente oficial](https://github.com/DavidHDev/react-bits/tree/main/src/ts-default/Components/ScrollStack) a Astro, TypeScript y CSS, sin añadir React ni paquetes. Cada tarjeta se fija bajo el encabezado; la siguiente asciende, cubre la anterior y la deja detrás, ligeramente reducida y oscurecida. Al llegar a la última y terminar el tramo de permanencia, se recupera el recorrido vertical normal. La progresión se invierte al subir y conserva el scroll nativo, sin capturar rueda ni gestos. Se incluye el aviso de licencia del autor junto al controlador adaptado.

Las tarjetas de escritorio aprovechan hasta 90 rem de ancho y el alto de pantalla disponible, con un límite horizontal de proporción; se reserva lugar para el título, la cabecera real, los bordes de la pila y un margen inferior. En celular el ancho también queda limitado por el alto disponible para conservar tarjetas cuadradas, completas bajo el título. El fondo de cada tarjeta es su foto, con un degradado para leer el texto. Escritorio muestra título, resumen y «Ver más»; celular oculta el resumen. La tarjeta que queda detrás se reduce un 5 % por nivel, hasta el límite del 80 %, y se oscurece un 20 % acumulativo por nivel, siguiendo el componente de referencia. Las fotos no giran ni se desenfocan.

El teclado lleva a la tarjeta cuyo enlace recibe foco para que nunca quede tapado por otra. Con movimiento reducido o sin JavaScript, las tres propuestas aparecen en el flujo normal, con todos sus enlaces. La ruta dinámica devuelve destinos solo en desarrollo y carga los componentes y las fotos de revisión mediante imports condicionales. El primer control de build detectó que los imports estáticos emitían esas fotos aunque la ruta no generara página; el aislamiento se corrigió antes de cerrar la prueba. El build público ya no incluye la ruta ni esos medios.

Verificación: seis casos de cálculo, con RED al importar el módulo aún inexistente y GREEN con escala, cobertura parcial, acumulación, reversibilidad, límites y pila vacía. `npm run verify`: **64/64 pruebas** y Astro check sobre 70 archivos sin diagnósticos. Chromium comprobó 1440 × 900, 1366 × 768, 1024 × 768, 390 × 844, 376 × 523, 320 × 568 y 844 × 390: título y tarjeta activa completos, proporción horizontal/cuadrada, apilado real, retorno al subir, teclado, movimiento reducido y ausencia de desbordes y errores. En las vistas de escritorio de poca altura se compactan letras y espaciados para conservar también la descripción. También se comprobó la alternativa sin JavaScript y que la principal mantiene el acordeón. Se revisaron capturas de inicio, superposición y última tarjeta en escritorio y celular. Los tres botones «Ver más» abren sus fichas actuales y, al terminar la pila, el encabezado deja de fijarse y se continúa hacia Nosotros.

La alternativa sigue **pendiente de elección**. No se aplicó a la principal ni se realizaron commit, push o merge.

#### Preview sin navegación de escritorio

Franco pidió retirar la navegación fija de escritorio y dedicar todo ese espacio a aumentar el alto de las tarjetas. La ruta de prueba ahora oculta su cabecera por encima de 45 rem, sin dejar una franja reservada. El controlador existente detecta la altura cero y recalcula el título, los topes y el alto disponible. Se amplió el límite anterior del 64 % del ancho para que no impida aprovechar el espacio recuperado, conservando las tarjetas más anchas que altas. El menú y las tarjetas móviles mantienen sus medidas. El cambio se limita al preview.

La comparación real antes/después mostró 97 px adicionales de tarjeta en 1440 × 900 (624,9 → 721,9 px) y 1366 × 768 (500,5 → 597,5 px). En 1024 × 900 pasó de 626,5 a 733,1 px al liberar también el límite anterior. Las tarjetas móviles de 390 y 376 px de ancho conservan sus lados de 358 y 344 px, respectivamente. El encabezado «Propuestas» y cada tarjeta activa siguen entrando completos en pantalla.

Se revisaron de nuevo las siete vistas, el apilado reversible, teclado, los textos completos, movimiento reducido y la alternativa sin JavaScript; se comprobaron capturas de escritorio y celular. La principal mantiene su acordeón y su navegación. `npm run verify`: 64/64 pruebas y tipos sin diagnósticos; el build público sigue excluyendo la ruta y los medios de prueba. `git diff --check` sin incidencias. Sin commit, push ni merge.

#### Tarjetas de escritorio un 15 % más angostas

Franco pidió reducir su ancho para ajustar mejor las fotos horizontales. La pila ahora ocupa el 85 % del ancho anterior por encima de 42 rem y permanece centrada, sin mover el encabezado. Conserva el alto disponible; su límite de altura también contempla el nuevo ancho para no convertirla en vertical en vistas altas. El atributo `sizes` acompaña el ancho menor. Celular mantiene sus medidas.

Medidas verificadas: en 1440 × 900 el ancho pasó de 1376,6 a 1170,1 px y el alto sigue en 721,9 px; en 1366 × 768, de 1305,9 a 1110 px con alto de 597,5 px; en 1024 × 900, de 978,9 a 832,1 px con alto de 733,1 px. Las tarjetas móviles de 390 y 376 px siguen siendo cuadradas de 358 y 344 px. Se comprobó el recorrido en las siete vistas, textos y botones completos, reversibilidad, teclado, movimiento reducido y alternativa sin JavaScript. Astro check: 70 archivos sin diagnósticos. Captura de escritorio revisada y `git diff --check` sin incidencias. Solo cambia el preview; sin commit, push ni merge.

#### Segunda variante: tarjetas de escritorio 16:9

Franco pidió otra versión en **`/pruebas/propuestas-stack2/`** con las tarjetas aún más angostas y en 16:9. Se añadió una variante opcional al componente compartido: en escritorio usa hasta el 75 % del ancho base, centrado, con el ancho también limitado por la altura disponible multiplicada por 16/9. La altura deriva de `aspect-ratio: 16 / 9`; así la proporción es real y se mantienen completos el encabezado y la tarjeta. Las imágenes solicitan una resolución acorde al nuevo ancho.

En celular se conserva el marco cuadrado con título y «Ver más». La primera ruta mantiene su ancho del 85 % y sus alturas anteriores. Las dos variantes comparten fotos, textos, enlaces y controlador, y ninguna reemplaza el acordeón de la principal. La nueva ruta también se genera solo en desarrollo.

Se comprobó la nueva variante en siete tamaños, incluyendo la proporción 16:9 de las tres tarjetas en las vistas de escritorio, la proporción cuadrada en celular, textos y acciones completos, apilado reversible, teclado, movimiento reducido y ausencia de JavaScript. Se verificaron también las dimensiones anteriores de la primera variante y el acordeón de la principal. Se revisaron capturas de escritorio y celular. `npm run verify`: 64/64 pruebas y tipos sin diagnósticos. El build público excluye las dos rutas de prueba y sus medios. `git diff --check` sin incidencias. Sin commit, push ni merge.

#### Botón «Ver más» expandible en petróleo

Franco eligió por ahora las tarjetas 16:9 y aportó un video y el código de Learn More Button de Pixel Perfect UI. Se adaptó el recurso únicamente en `propuestas-stack2`: el círculo de 40 px se expande hasta cubrir el enlace, con degradado petróleo, brillo interior y sombras; la flecha pasa de chevrón a flecha completa, avanza 10 px y aumenta un 5 %. Se conserva el texto «Ver más» y el destino comercial de cada propuesta.

La implementación usa el mismo enlace semántico, SVG y transiciones CSS: no requiere React, Framer Motion, Tailwind ni paquetes nuevos. El ancho anima durante 650 ms con una curva de rebote leve; el icono durante 550 ms y el trazo aparece en 150 ms con 50 ms de retraso. Hover, foco visible y pulsación activan el tratamiento; con movimiento reducido cambia de estado sin transición. En celular se navega con un toque, con un área de al menos 44 px. La primera variante conserva su botón rectangular, y la principal no cambia.

Se inspeccionaron fotogramas del video y las capturas propias de reposo, hover y celular. Chromium verificó círculo inicial, crecimiento progresivo, flecha, reversión, ausencia de cambio en el tamaño del enlace, foco, Enter, toque y movimiento reducido. El recorrido de las tarjetas volvió a pasar en las siete vistas, con textos y acciones completos, proporciones, teclado y alternativa sin JavaScript. Astro check sobre 70 archivos sin diagnósticos y `git diff --check` sin incidencias. Se volvió a levantar el servidor local que estaba detenido. Sin commit, push ni merge.

#### Tercera variante: Arrow Fill Button

Franco pidió probar [Arrow Fill Button de Hyperiux / 21st.dev](https://21st.dev/@hyperiux/components/arrow-fill-button). Se creó `/pruebas/propuestas-stack3/`, conservando las tarjetas 16:9, sus fotos y enlaces, y los marcos cuadrados móviles. El botón es una píldora petróleo con un círculo crema a la derecha. Al pasar el mouse o recibir foco, el círculo se expande hasta cubrir el enlace, revela el texto petróleo y una flecha entrante reemplaza a la saliente. Las transiciones duran 450 ms, con la curva de la demostración pública. El botón anterior sigue en `stack2`; no se reemplazó el acordeón de la principal.

Se recreó el comportamiento visual desde la demostración pública, sin acceder al código del registro que requiere autenticación. `BotonRelleno.astro` usa un enlace semántico, SVG y CSS, sin React ni dependencias. El área táctil es de 48 px, el enlace funciona con un toque y Enter, y movimiento reducido elimina las transiciones. Las etiquetas decorativas no duplican el nombre accesible.

Chromium comprobó reposo, relleno progresivo, intercambio de flechas, reversión, dimensiones estables, foco, Enter, toque y movimiento reducido. Se inspeccionaron capturas de escritorio y celular. El recorrido de las tarjetas pasó en siete tamaños, incluida la alternativa sin JavaScript y la conservación de las variantes anteriores y la principal. Se corrigió una espera fija demasiado corta del script temporal de QA para esperar el cambio efectivo de la preferencia de movimiento. `npm run verify`: 71 archivos sin diagnósticos y 64/64 pruebas; el build público protege los borradores. `git diff --check` sin incidencias. La elección del botón queda pendiente de Franco. Sin commit, push ni merge.

#### Botón compacto y cuatro composiciones de los textos

Franco consideró demasiado grande el botón en escritorio y celular, y pidió explorar título y descripción. La píldora visible se redujo de 48 a 36 px, con círculo de 26 px y tipografía DM Sans de 13 px. El enlace conserva 44 px de alto para tocarlo cómodamente. El relleno animado termina dentro de la nueva píldora, sin modificar la geometría durante hover o foco. Se aplica en `stack3` y las nuevas pruebas; no cambia el botón de `stack2`.

Cuatro rutas de desarrollo reutilizan las mismas tarjetas y el catálogo: `propuestas-texto-a` organiza título y descripción al pie izquierdo; `propuestas-texto-b` separa el título superior del resumen inferior; `propuestas-texto-c` centra título, resumen y botón al pie; `propuestas-texto-d` usa una franja crema inferior con texto tinta. Se mantienen Bricolage y DM Sans y no se modifica el copy. En celular solo aparecen título y botón, respetando el alcance previo. La composición centrada necesitó un selector global acotado para alinear la raíz del botón Astro hijo.

Se comprobaron las tres tarjetas de cada variante en 1440×900, 1024×768, 390×844, 320×568 y 844×390: proporciones, texto completo, enlaces, ausencia de solapamientos y de desbordamiento. Se revisaron las ocho capturas de escritorio y celular. El botón conserva hover reversible, foco, Enter, toque y movimiento reducido. `npm run verify`: 71 archivos sin diagnósticos y 64/64 pruebas, incluidos los builds que protegen borradores. `git diff --check` sin incidencias. Las cuatro opciones quedan pendientes de elección. Principal intacta; sin commit, push ni merge.

#### Composición centrada: comparación del orden

Franco eligió la opción centrada y pidió dos previews: el orden original con título y descripción sobre el botón (`propuestas-texto-c`), y el inverso con botón sobre el bloque de texto (`propuestas-texto-c-invertida`). Se añadió una opción booleana al componente compartido que cambia las filas de la cuadrícula. Se conservan la alineación centrada al pie, distancias, botón compacto, fotos, tipografías y movimiento. Celular sigue mostrando solo título y botón. La principal no cambia; el orden definitivo está pendiente de elección.

Se revisaron las tres propuestas de ambos órdenes en 1440×900, 390×844, 320×568 y 844×390: orden vertical, centrado horizontal, texto completo, botón y ausencia de desbordamiento. Se inspeccionaron las capturas de escritorio y celular. Astro check sobre 71 archivos sin diagnósticos y `git diff --check` sin incidencias. Sin commit, push ni merge.

#### Aplicación en la principal: centrada con botón debajo

Franco aprobó el orden con botón abajo y pidió que cada descripción ocupe como máximo una línea. `ConjuntoPropuestas.astro` ahora utiliza la pila compartida en lugar del acordeón, con marcos 16:9 en escritorio y cuadrados en celular. El título, resumen y botón compacto se centran al pie de la foto. Se conservan catálogo, fotos, destinos y «Armá tu propuesta» al final. En celular siguen apareciendo solo título y botón.

Los componentes `PilaPropuestas.astro` y `BotonRelleno.astro` se promovieron desde `components/pruebas/` a `components/`; el controlador se movió a `scripts/pila-propuestas.ts`. Las rutas de comparación reutilizan esa implementación. La principal permite el ancho de sección del preview aprobado, conservando sus márgenes y la navegación flotante existente. El build público mantiene el filtrado editorial y su alternativa para contenidos aprobados sin las fotos de muestra.

El resumen dispone de todo el ancho interior del bloque, con tamaño adaptable, `white-space: nowrap` y puntos suspensivos como límite de seguridad. Las tres descripciones completas entran en las vistas revisadas de 1440×900, 1366×768, 1024×768 y 768×1024. En 844×390, el espacio restringido por el alto activa el recorte a una línea. No se modificaron los textos editoriales.

Verificación: base de 6/6 pruebas del apilado; el test de integración actualizado falló primero porque la principal todavía mostraba el acordeón y pasó tras la integración. `npm run verify`: 71 archivos sin diagnósticos y 64/64 pruebas, incluidos los builds con datos aprobados y la protección de borradores. Chromium verificó las tres propuestas en siete tamaños, proporciones, centrado, texto de una línea, apilado, teclado, toque, movimiento reducido y alternativa sin JavaScript. Se inspeccionaron las capturas de la principal en escritorio y celular. `git diff --check` sin incidencias. Sin commit, push ni merge.

#### Preview móvil con un botón exterior por tarjeta

Franco pidió ver la primera opción propuesta para separar el botón de la foto: `/pruebas/propuestas-boton-exterior/`. Se incorporó una opción del componente compartido que añade el botón debajo de cada foto solo en celular, a 12 px del marco y centrado sobre el papel. El botón interior se oculta en ese tamaño; escritorio conserva el diseño aprobado. Se reserva el alto conjunto de foto cuadrada, espacio y área táctil de 44 px, para que entre con el título de sección en una pantalla pequeña.

La opacidad del botón saliente comienza a bajar 64 px antes de que la próxima tarjeta alcance su borde inferior y llega a cero con 8 px de anticipación. La entrada se concentra en los últimos 56 px antes del tope de la nueva tarjeta. Ambos cambios usan una progresión suave dependiente del scroll y se revierten al subir. Durante el cruce se bloquean los eventos de puntero del botón; el recorrido de teclado lleva a la propuesta correspondiente mediante el foco ya existente. Sin JavaScript o con movimiento reducido se conserva el flujo estático con todos los botones visibles. La principal no activa esta variante.

Se partió de 6/6 pruebas de la pila y se añadieron dos casos de comportamiento para la salida anticipada y la entrada del siguiente botón, con extremos y progreso intermedio; fallaron antes de crear el helper y pasaron después. `npm run verify`: 71 archivos sin diagnósticos y 66/66 pruebas. Chromium verificó 390×844, 320×568, 375×667 y 390×520, incluyendo ambas transiciones, reversión, centrado, marco cuadrado, teclado, movimiento reducido y navegación táctil. Escritorio de 1440×900 y principal conservados; alternativa sin JavaScript con tres enlaces accesibles. Se inspeccionaron capturas de reposo, transición y segunda propuesta en celular y de escritorio. `git diff --check` sin incidencias. Pendiente de elección; sin commit, push ni merge.

#### Botón exterior que sale y se esconde detrás de la foto

Franco pidió reemplazar el desvanecimiento por un deslizamiento desde debajo de la tarjeta. Se ajustó la misma ruta de prueba: el enlace se desplaza verticalmente entre su posición visible y el interior de la foto, conservando su opacidad. Un recorte sigue el borde inferior real del marco; el controlador contempla la reducción de escala de la tarjeta para que el botón quede completamente escondido. Se reutilizan el progreso y los momentos de entrada y salida ya probados, así como el bloqueo de puntero durante el cruce. El recorrido es reversible. El foco exterior usa petróleo para contrastar sobre el papel. No se activa en la principal.

Chromium comprobó en 390×844 y 320×568 el desplazamiento intermedio sin fade, el recorte completo al ocultarse, la aparición desde el borde de la segunda tarjeta, el regreso al subir, el foco de teclado y la alternativa de movimiento reducido. Se inspeccionaron las capturas de entrada, salida y estado visible. La prueba visual falló con el movimiento anterior y pasó con el nuevo. Tipos, pruebas y build se volvieron a verificar; no se agregaron dependencias. Sin commit, push ni merge.

#### Botón exterior móvil un 10 % más grande

Franco pidió aumentar un 10 % el botón de la preview móvil. Se aplicó una escala uniforme a todo el enlace: píldora de 39,6 px y área táctil de 48,4 px. El bloque reserva ahora 60,4 px, incluyendo los 12 px de separación. El desplazamiento inverso compensa la escala para que el botón siga quedando completamente detrás del borde de la foto, incluso cuando la tarjeta se reduce. Se mantiene el tamaño anterior en escritorio y en la principal.

Chromium comprobó el factor 1,1 en ancho y alto, la entrada y la salida recortadas, la reversión, el foco y movimiento reducido en 390×844 y 320×568; se inspeccionó la captura móvil actualizada. `npm run verify`: 71 archivos sin diagnósticos y 66/66 pruebas; `git diff --check` sin incidencias. Las alternativas de botón lateral para escritorio quedan en discusión, sin implementar ni elegir todavía. Sin commit, push ni merge.

#### Preview de escritorio con botón lateral y conjunto centrado

Franco pidió implementar en la misma preview la opción de tarjeta y botón lateral como un conjunto centrado. A partir de 1024 px, se reserva una columna de 6,8 rem más 24 px de separación a la derecha de la foto. La pila amplía su ancho con ese espacio y se centra completa: la foto mantiene su proporción 16:9 y su ancho anterior cuando cabe; se desplaza unos 66,4 px a la izquierda. El botón se coloca al 76 % del alto de la tarjeta y sale horizontalmente desde detrás del borde derecho. Durante la salida, el recorte sigue el borde real de la foto, que también se desplaza al reducir su escala.

La entrada, el repliegue anticipado y la reversión usan el mismo progreso de scroll de la variante móvil. Entre 673 y 1023 px se conserva el botón dentro de la foto para no restringir demasiado su ancho; en celular siguen el botón exterior inferior y su escala aumentada un 10 %. Se mantienen teclado, movimiento reducido y flujo estático. La principal no activa el botón exterior.

La comprobación visual falló inicialmente porque escritorio aún ocultaba el botón exterior y pasó con la nueva variante. Chromium verificó las tres propuestas en 1440×900, 1366×768 y 1024×768: conjunto centrado, separación de 24 px, 16:9, entrada y salida horizontales, ocultación completa, reversión y foco. También comprobó la alternativa interior en 900 y 768 px y la conservación de la principal. La regresión móvil pasó en 390×844 y 320×568. Se inspeccionaron capturas de reposo, entrada y salida de escritorio. `npm run verify`: 71 archivos sin diagnósticos y 66/66 pruebas; `git diff --check` sin incidencias. Sin commit, push ni merge.

#### Móvil confirmado; descarte del lateral y comparación estática de escritorio

Franco confirmó el diseño móvil y rechazó el botón lateral de escritorio. Se activó `botonExteriorMovil` en la principal, conservando el cuadrado, el título interior y el botón inferior aumentado un 10 % con su salida y repliegue. Se retiraron del componente y del controlador la opción de escritorio, la columna lateral y el movimiento horizontal. Escritorio vuelve a la tarjeta centrada con botón interior provisional, hasta elegir su nuevo diseño.

Pidió explorar opciones de escritorio exclusivamente en PNG básicos. Se generaron cuatro capturas estáticas de 1088×612, con la misma foto real de vóley, los textos comerciales, Bricolage y DM Sans, y los elementos cerca del borde inferior: A, título a la izquierda y botón compacto a la derecha; B, misma disposición con enlace subrayado; C, título centrado y enlace integrado a la línea de descripción; D, acción pequeña de contorno en la esquina superior y textos centrados al pie. Se elimina la fila independiente del botón en las cuatro composiciones y se mantiene el resumen de una línea. Los PNG están en `ElCamello/outputs/propuestas-desktop/`, fuera del repositorio. No se añadieron rutas ni componentes interactivos para estas opciones.

Se inspeccionaron los cuatro PNG y se comprobó que textos y acción entren completos. La principal móvil pasó en 390×844 y 320×568, incluyendo entrada, salida, reversión, foco y movimiento reducido. `npm run verify`: 71 archivos sin diagnósticos y 66/66 pruebas; se comprobó la ausencia de referencias al lateral descartado en `src/`. Sin commit, push ni merge. Pendiente de elección de escritorio.

#### A provisional y nuevos botones para D en PNG

Franco eligió A por ahora y pidió seguir explorando D con botones más llamativos. Aclaró que abrir la ficha es la acción principal de esta sección y debe tener suficiente presencia para que se consulte la información de cada propuesta. No se implementó una opción de escritorio durante esta ronda: se conservaron los PNG y se registró A como preferencia provisional.

Se generaron cuatro nuevas capturas estáticas de 1088×612 con la misma foto, título y descripción de D: D1, el botón de contorno ampliado a 182×60 px; D2, píldora petróleo sólida de 188×56 px con círculo crema y flecha; D3, la combinación inversa en crema y petróleo, de las mismas dimensiones; D4, botón naranja de 264×64 px y texto «Conocé la propuesta». Se ubican en `ElCamello/outputs/propuestas-desktop/d-botones/`, fuera del repositorio. Se inspeccionaron los cuatro PNG y se verificó que los textos y las acciones entren completos. No se agregaron rutas ni componentes, y el diseño móvil confirmado se conserva. Documentación actualizada; sin cambios de aplicación ni nuevas ejecuciones de la suite, sin commit, push ni merge.

#### Tres previews funcionales D y acción «Ver propuesta» en móvil

Franco pidió pasar a previews en la web con el botón naranja, D2 petróleo y D3 crema, y cambiar también la acción móvil a «Ver propuesta». Se crearon `/pruebas/propuestas-d-naranja/`, `/pruebas/propuestas-d-petroleo/` y `/pruebas/propuestas-d-crema/`, solo en desarrollo y compartiendo fotos, contenido, apilado y destinos reales. En escritorio se muestra la acción en la esquina superior, con el título y resumen de una línea centrados al pie. Naranja mide 264×64 px; las píldoras D2/D3 miden 218×56 px para alojar «Ver propuesta».

`components/pruebas/BotonPropuesta.astro` reúne los tres tratamientos con enlaces semánticos, SVG, foco y hover, sin nuevas dependencias. Se importa de forma condicional en desarrollo. En celular se oculta ese botón superior y se conserva el exterior confirmado, con su escala y repliegue; ahora muestra «Ver propuesta», también en la principal. `BotonRelleno.astro` acepta una etiqueta para actualizar ambas capas de texto y el nombre accesible. La principal de escritorio mantiene el diseño provisional anterior.

Chromium verificó las tres fichas de cada variante en 1440×900, 1024×768, 844×390, 390×844 y 320×568: acciones visibles sin solaparse con los textos, descripciones de una línea, marco cuadrado móvil, acción exterior completa, foco y navegación correcta con Enter. Se comprobó la etiqueta y navegación con un toque en la principal móvil y se inspeccionaron capturas de escritorio y celular. `npm run verify`: 66/66 pruebas y tipos sin diagnósticos, incluidos los builds que protegen borradores; `git diff --check` sin incidencias. Sin commit, push ni merge. Las variantes de escritorio quedan pendientes de elección.

#### Reducción de los botones D en escritorio

Franco pidió reducir D2 y D3 un 20 % y naranja un 25 %. Se aplicó una escala uniforme con origen en la esquina superior derecha: petróleo y crema pasan de 218×56 a 174,4×44,8 px; naranja, de 264×64 a 198×48 px. El texto, los iconos y los contornos acompañan la escala y se conservan los 24 px de separación respecto de los bordes. El botón móvil confirmado mantiene su tamaño.

Chromium comprobó las dimensiones finales de las tres variantes, su posición, hover, foco y navegación a la ficha, además de la conservación del área móvil de 48,4 px. Se revisaron las tres capturas actualizadas. `npm run verify`: 66/66 pruebas y tipos sin diagnósticos; `git diff --check` sin incidencias. Sin commit, push ni merge.

#### Crema elegida: hover inverso al botón móvil, solo en preview

Franco eligió D3 crema y pidió revisar su hover antes de implementarla en la principal. Se reprodujo el comportamiento del botón móvil con los colores invertidos: el círculo petróleo se expande hasta cubrir la píldora crema, el texto cambia a crema mediante un recorte progresivo y la flecha entrante reemplaza a la saliente. Se usan la misma duración de 450 ms y curva `cubic-bezier(.785,.135,.15,.86)`. Se conserva el tamaño reducido de 174,4×44,8 px y la posición actual.

El cambio se limita a la variante crema de `components/pruebas/BotonPropuesta.astro`; petróleo, naranja y la principal conservan sus tratamientos. Hover, foco visible y pulsación comparten el efecto; al retirar el mouse vuelve al estado inicial y movimiento reducido elimina las transiciones. La capa decorativa de texto no duplica el nombre accesible del enlace. La implementación en la principal sigue pendiente de aprobación.

La prueba del navegador falló inicialmente por ausencia del relleno y pasó después de añadirlo. Chromium comprobó tamaño estable, círculo inicial, expansión progresiva petróleo, texto crema, intercambio de flechas, reversión, foco, movimiento reducido y navegación con Enter. También verificó la conservación de las otras previews y la navegación táctil móvil. Se inspeccionaron las capturas de reposo y hover completo. `npm run verify`: 66/66 pruebas y tipos sin diagnósticos; `git diff --check` sin incidencias. Sin commit, push ni merge.

#### D3 crema implementada en la principal

Franco aprobó implementar la opción crema con su hover inverso. `ConjuntoPropuestas.astro` ahora activa `botonEsquina="crema"`. Se promovió `BotonPropuesta.astro` desde `components/pruebas/` a `components/` y se importa como componente compartido, sin depender de la condición de desarrollo. La principal y las previews reutilizan el mismo botón. Se conservan el tamaño reducido de 174,4×44,8 px, los 24 px de separación en la esquina superior derecha, «Ver propuesta», el título y resumen de una línea centrados al pie y el hover de 450 ms.

La versión móvil mantiene el botón petróleo exterior confirmado, su escala, etiqueta y salida/repliegue detrás de la foto. Los destinos, fotos y textos comerciales siguen siendo los mismos. El build conserva el filtrado editorial de medios y datos pendientes.

El test de integración actualizado falló primero porque la principal todavía no activaba el botón crema y pasó después de integrar el componente. `npm run verify`: 66/66 pruebas y tipos sin diagnósticos, incluidos los builds con datos aprobados y la protección de borradores. Chromium verificó las tres propuestas de la principal en 1440×900, 1024×768, 844×390, 390×844 y 320×568: tamaños, posición, lectura, descripciones de una línea, foco, movimiento reducido y enlaces. También comprobó el hover reversible en escritorio, navegación táctil móvil y alternativa sin JavaScript. Se inspeccionaron capturas de la principal en escritorio y celular. `git diff --check` sin incidencias. Sin commit, push ni merge.

#### Entrada de la primera tarjeta completa desde abajo

Franco aclaró que el efecto solicitado corresponde a la tarjeta completa. Se activó `entradaInicial` en la principal: el título «Propuestas» se fija primero y la primera tarjeta sube desde el borde inferior de la vista hasta su tope habitual, igual que las siguientes. Se añade un recorrido inicial dentro de la pila cuya altura deriva de la ventana y del tope de las tarjetas. El movimiento utiliza el flujo y el scroll nativos y es reversible; no añade una aparición por tiempo ni altera las dimensiones, los botones o el apilado posterior.

El cálculo de los destinos de teclado incluye ese recorrido para que el foco siga llevando a la tarjeta correspondiente. Con movimiento reducido o sin JavaScript, el espacio inicial se oculta y no queda un hueco en el flujo estático. Se activa solo en la principal, conservando las comparaciones históricas. La propuesta personalizada sigue en planificación; en esta ronda no se eligieron ni implementaron su foto o sus textos.

Las ocho pruebas existentes del apilado pasaron como base. La prueba de navegador falló antes de incorporar el recorrido y pasó después: en 1440×900, 1024×768, 390×844 y 320×568 se comprobó que la primera tarjeta comienza en el borde inferior, asciende con el scroll mientras el título queda fijo, conserva su tamaño, vuelve al subir y permite llegar a las siguientes con teclado. También se verificaron el apilado final y las alternativas con movimiento reducido y sin JavaScript. Se inspeccionaron las capturas intermedias y finales. `npm run verify`: 66/66 pruebas y tipos sin diagnósticos; `git diff --check` sin incidencias. Sin commit, push ni merge.

#### Entrada anticipada durante la llegada de Propuestas

Franco precisó que la primera tarjeta debe comenzar a subir mientras aparece la sección y estar en su posición cuando se vean el título y la escena completa. Se retiró el espaciador de la iteración anterior. Ahora el primer grupo se desplaza verticalmente durante la aproximación de la sección, con progreso suavizado y reversible, y termina cuando caben el título, la foto y el botón móvil en la ventana. El recorrido adicional se limita al 20 % del alto de la tarjeta, con un máximo de 120 px; no agrega altura al documento. Las siguientes tarjetas, el apilado, las dimensiones y los botones mantienen su comportamiento. Movimiento reducido y ausencia de JavaScript conservan el flujo estático.

Evidencia TDD: base de 8 pruebas del apilado; RED de los dos nuevos casos por ausencia de `calcularEntradaPrimera`; GREEN de 10/10 casos, incluyendo escritorio, celular, reversión y geometría inválida. `npm run verify`: 68/68 pruebas y tipos sin diagnósticos. Chromium comprobó el inicio, punto intermedio y final anticipado, reversión, teclado, apilado posterior y movimiento reducido en 1440×900, 1024×768, 390×844 y 320×568, además de la alternativa sin JavaScript. Se inspeccionaron capturas de escritorio y celular. Tras los builds, Astro conservaba estilos obsoletos en el servidor de desarrollo: se reinició para comprobar y servir la regla actual. KB actualizada. Sin commit, push ni merge.

#### Afinación: inicio más tardío y subida más extendida

A pedido de Franco, la primera tarjeta espera a que la sección haya avanzado el 12 % del alto de la ventana antes de empezar su subida adicional. El tramo de animación pasa al 120 % del alto de la escena, limitado para terminar antes del sticky del encabezado. Conserva la amplitud, la suavización, la reversión y el flujo sin huecos añadidos; no cambia las siguientes tarjetas ni los botones.

TDD: base 10/10; los dos casos de entrada fallaron al exigir el nuevo ritmo y pasaron tras ajustar el cálculo. `npm run verify`: 68/68 pruebas y tipos sin diagnósticos. Chromium comprobó inicio, mitad, final, reversión, teclado, tamaño y apilado en 1440×900, 1024×768, 390×844 y 320×568; movimiento reducido y alternativa sin JavaScript también correctos. Capturas de escritorio y celular inspeccionadas. Guía visual actualizada; sin operaciones Git.

#### Armá tu propuesta como cuarta tarjeta

Franco eligió la foto recomendada DSC_0080 (`predio-atardecer.webp`), el título «Armá tu propuesta» y la bajada «Actividades, gastronomía y todo lo que necesites para un encuentro a tu manera.». Se integró como última tarjeta del apilado de revisión, eliminando la duplicación del bloque de texto posterior. La foto usa foco horizontal al 65 % para conservar la palestra en el recorte cuadrado móvil. Mantiene la composición compartida: 16:9, título y bajada de una línea en escritorio; cuadrado y título en celular.

La acción es «Contanos tu idea», con el mismo botón crema de escritorio y petróleo exterior móvil. Reutiliza el ámbito personalizado de `resolverWhatsApp`, sin crear una ficha adicional ni habilitar datos pendientes. Como el número y el mensaje aún están provisionales, se representa mediante un botón nativo deshabilitado; cuando ambos estén confirmados, se renderiza el enlace correspondiente. Los componentes de botón ahora admiten etiqueta configurable y ausencia de destino. El texto comercial queda en el catálogo con revisión pendiente de la dueña. La integración fotográfica sigue el filtro editorial vigente de desarrollo y el build conserva su alternativa sin medios pendientes.

TDD: prueba de integración base aprobada, RED al exigir cuatro tarjetas en vez de tres y GREEN tras la integración. `npm run verify`: 68/68 pruebas y tipos sin diagnósticos, incluidos los builds que protegen datos y medios pendientes. Chromium comprobó cuatro tarjetas, orden, foto, texto, marco, botones, apilado de las cuatro, reversión, ausencia de desbordes y movimiento reducido en 1440×900, 1024×768, 390×844 y 320×568, más la alternativa sin JavaScript. Se inspeccionaron capturas de escritorio y celular. Guía visual actualizada. Sin commit, push ni merge.

#### Botón verde de WhatsApp para Armá tu propuesta

Franco pidió diferenciar la acción personalizada con un botón verde y el ícono de WhatsApp, manteniendo «Contanos tu idea». Se incorporó una variante específica: fondo `#0C7A3E`, texto e ícono blancos, con el SVG de WhatsApp ya disponible en el proyecto a la izquierda y sin flechas. En hover, foco o pulsación el fondo pasa a `#096433`. Escritorio conserva el tamaño de 174,4×44,8 px y la posición superior derecha; móvil conserva el botón exterior, el alto táctil escalado y la entrada/repliegue guiados por scroll. Las otras tres propuestas mantienen sus botones anteriores y la validación pendiente del contacto sigue intacta.

La prueba de integración falló antes de incorporar la nueva variante y pasó después. `npm run verify`: 68/68 pruebas y tipos sin diagnósticos. Chromium comprobó el verde y texto blanco, SVG real visible, hover, etiqueta y tamaños, además del apilado, reversión y movimiento reducido en 1440×900, 1024×768, 390×844 y 320×568; alternativa sin JavaScript correcta. Capturas de escritorio y celular inspeccionadas. Guía visual actualizada. Sin commit, push ni merge.

#### Preview de hover expansivo para WhatsApp

Franco mantuvo el botón verde, pero pidió comparar un hover similar al de las otras propuestas antes de cambiar la principal. La ruta de desarrollo `/pruebas/propuestas-whatsapp-hover/` muestra únicamente la tarjeta personalizada con la foto y el contenido del catálogo. `components/pruebas/BotonWhatsAppRelleno.astro` añade un círculo crema a la izquierda que se expande sobre el fondo verde y revela el texto verde mediante recorte progresivo. Mantiene el SVG real de WhatsApp, «Contanos tu idea», el tamaño de escritorio y el área táctil móvil. La transición dura 450 ms con `cubic-bezier(.785,.135,.15,.86)` y se revierte al salir. Hover, foco y pulsación comparten el efecto; con movimiento reducido es inmediato.

PilaPropuestas admite la variante únicamente mediante un opt-in de preview y carga el componente solo en desarrollo. La principal conserva el hover anterior. El botón de la prueba es una acción de demostración sin destino, habilitada para revisar teclado y toque; no envía consultas ni habilita el contacto pendiente. La ruta queda fuera del build público.

`npm run verify`: 68/68 pruebas y tipos sin diagnósticos. Chromium revisó en 1440×900 y 390×844 el reposo, expansión parcial y completa, reversión, foco, movimiento reducido y conservación de la principal. Capturas inspeccionadas. Guía visual actualizada con el estado pendiente de elección. Sin operaciones Git.

#### Máscara blanca aplicada con el diseño inicial verde

Franco aprobó aplicar el efecto en la principal, con una condición: conservar el botón verde anterior en reposo, sin círculo blanco. Se integró una capa blanca en `BotonPropuesta.astro` y `BotonRelleno.astro`, recortada mediante una máscara circular de radio cero cuyo origen coincide con el ícono izquierdo. Al interactuar, la máscara crece hasta cubrir la píldora y revela una copia decorativa del texto y el SVG en verde. El fondo, tamaño, posición, etiqueta e ícono iniciales se conservan. Se utiliza blanco `#FFFFFF` y transición de 450 ms; el efecto se revierte al salir y movimiento reducido lo vuelve inmediato.

Se retiraron el componente temporal `components/pruebas/BotonWhatsAppRelleno.astro` y el opt-in de la pila. La ruta de comparación conserva la tarjeta aislada, pero ahora usa los botones compartidos de la principal. La validación pendiente de WhatsApp no se modificó.

`npm run verify`: 68/68 pruebas y tipos sin diagnósticos. Chromium comprobó la máscara inicialmente de radio cero, expansión parcial y completa, fondo blanco y texto verde finales y reversión en 1440×900, 1024×768, 390×844 y 320×568. Se verificaron foco y movimiento reducido habilitando temporalmente solo el botón del navegador de prueba; los datos del proyecto y su estado deshabilitado se conservaron. Apilado, proporciones, ausencia de desbordes y alternativa sin JavaScript correctos. Capturas de reposo y hover inspeccionadas. Guía visual actualizada. Sin commit, push ni merge.

#### Salida sincronizada del título Propuestas en celular

Franco detectó que, al terminar la última tarjeta y avanzar hacia Nosotros, «Propuestas» permanecía sticky y seguía acompañando el scroll. Se reprodujo en Chromium a 390 px: después de avanzar 120 px desde el final del sticky de las tarjetas, la última foto había subido 120 px pero el título seguía en 18,56 px. El encabezado estaba limitado por la sección completa, mientras que las tarjetas terminaban su recorrido dentro de la pila.

El controlador ahora deriva la salida del título de la posición real del último grupo respecto de su tope sticky. Solo en móvil, cuando la última tarjeta empieza a abandonar ese tope, el título recibe el mismo desplazamiento hacia arriba. El movimiento es continuo y reversible; no cambia alturas, espaciadores ni el recorrido de las tarjetas. Al cambiar a escritorio o activar movimiento reducido se limpia el ajuste. No se modifica la presentación de escritorio.

La base de 10 pruebas del apilado pasó. La comprobación de navegador falló con el comportamiento anterior y pasó tras corregirlo: en 390×844 y 320×568 el título y la última tarjeta suben los mismos 120 px, el título queda fuera de vista al avanzar hacia Nosotros y recupera su posición al volver. También se revisaron 768×1024 y 1440×900, donde el encabezado conserva el comportamiento previo, y la alternativa de movimiento reducido. Se inspeccionó la captura móvil tras el regreso. `npm run verify`: 68/68 pruebas y tipos sin diagnósticos. Guía visual actualizada; sin commit, push ni merge.

#### Nosotros: relato condensado y exploración de retrato central

Franco pidió conservar el primer párrafo y reemplazar los dos restantes por «Somos una familia con más de 15 años en el rubro. Hoy seguimos trabajando con la misma pasión y dedicación para que cada visitante disfrute de un día especial y diferente.». Se actualizó el catálogo, su referencia editorial de C-17 y las expectativas existentes de las pruebas. La confirmación con la dueña sigue pendiente.

Para la nueva composición se generaron PNG con el retrato provisional existente al centro y «Nosotros» por detrás en la zona superior. A mantiene naranja y distribuye un párrafo a cada lado; B separa la imagen del relato mediante una franja crema inferior; C usa crema con título naranja y texto a los lados. En celular, las tres llevan los párrafos debajo. Las fuentes son Bricolage y DM Sans. Los diseños no se aplicaron a la principal: solo cambió el contenido solicitado.

Los artefactos están fuera del repositorio en `../outputs/diseno-nosotros/`, incluidos tres PNG comparativos y capturas individuales a 1440×720, 390×760 y 320×568. Se renderizaron con Chromium y los recursos locales, sin generar ni editar la fotografía. Se comprobó que ningún párrafo quedara recortado y se inspeccionaron visualmente las variantes y la adaptación pequeña. `npm run verify`: 68/68 pruebas y tipos sin diagnósticos. Guía visual actualizada; elección pendiente. Sin commit, push ni merge.

#### Nosotros: composición A elegida y fondo por definir

Franco eligió A, con retrato central y título detrás, y pidió evaluar fondos antes de implementarla. Las dos líneas principales son papel naranja como Instalaciones y fotografía desenfocada. Se revisaron los recursos reales: DSC_0028 (hamaca entre árboles), IMG_9293 (panorama montañoso) y _DSC0119 (relieve cercano con vegetación). Se recomienda comparar primero papel naranja, DSC_0028 y IMG_9293; una veladura cálida puede unificar la foto con el retrato y conservar la legibilidad. DSC_0080 se considera menos conveniente por repetirse inmediatamente en la tarjeta personalizada anterior.

Otras posibilidades discutidas son papel naranja con iluminación tonal suave, foto teñida de terracota y curvas de nivel discretas. Ningún fondo quedó elegido ni se modificó el diseño de la principal. Se preparó `../outputs/diseno-nosotros/candidatos-fondo.png` con tres fotografías sin desenfoque para apoyar la comparación. Guía visual actualizada con la elección A y el fondo pendiente. Sin cambios de código ni operaciones Git.

#### Rutas para comparar los fondos de Nosotros

Franco pidió rutas de preview para papel naranja, papel iluminado, cuatro fotos desenfocadas y foto teñida de terracota. Se crearon `components/pruebas/NosotrosFondos.astro` y `pages/pruebas/nosotros/[...variante].astro`, con 13 rutas solo en desarrollo: índice, papel, papel/iluminado, índices de imágenes y terracota y cuatro subrutas por cada tratamiento fotográfico (0028, 9293, 0119 y 0080). Los índices fotográficos muestran 0028. Una barra de comparación enlaza los tipos de fondo y las fotos; no es fija ni tapa la composición.

Todas las variantes mantienen A, los dos párrafos del catálogo y el retrato provisional existente. El papel usa el mismo recurso naranja de Instalaciones. El iluminado añade una luz radial cálida detrás del retrato. Las fotos mantienen su color con desenfoque de 6 px y veladura de contraste; terracota combina escala de grises, luminosidad sobre naranja y 5 px de desenfoque. Se reutilizan los derivados de las cuatro fotos sin generar nuevos originales. Los encuadres se adaptan a móvil; los párrafos pasan debajo y la imagen conserva el centro. La principal no fue modificada y ninguna variante quedó aprobada como definitiva.

`npm run verify`: 68/68 pruebas y tipos sin diagnósticos, incluidos los builds que excluyen previews y borradores. Chromium recorrió las 13 rutas en 1440×900, 1024×768, 390×844 y 320×568: respuestas 200, fondos e imágenes cargados, dos párrafos completos, retrato centrado y sin superposiciones ni desbordes. También se comprobó la navegación sin JavaScript y que la principal conserve su sección anterior. Se inspeccionaron capturas de papel, fotografía, terracota e iluminación móvil. Guía visual actualizada. Sin commit, push ni merge.

#### Previews de Nosotros con el contexto de Propuestas

Franco pidió ver el final de la sección anterior para comparar el cambio de fondo. Las 13 rutas ahora reutilizan `ConjuntoPropuestas.astro` y `FondoPagina.astro`, conservando las cuatro tarjetas, sus botones y el scroll real. Cada ruta abre cerca del final, con la unión entre Propuestas y Nosotros al 45 % del alto de pantalla. Los enlaces del comparador llevan a ese mismo encuadre mediante un ancla; «Cambiar fondo» permite volver a los controles. Se puede retroceder para recorrer la sección anterior completa. No se añadió margen entre las secciones ni se modificó la principal.

`npm run verify`: 68/68 pruebas y tipos sin diagnósticos. Chromium verificó papel, papel iluminado, foto y terracota en 1440×900, 390×844 y 320×568: contexto real de cuatro tarjetas, textura general cargada, apertura en la unión, última propuesta visible, ausencia de separación añadida o desbordes y navegación de ida y vuelta entre controles y transición. También se comprobaron las secciones y enlaces sin JavaScript. Capturas de escritorio y celular inspeccionadas. Guía visual actualizada. Sin commit, push ni merge.

#### Ajustes de las fotos de fondo y variante horizontal del pórtico

Franco pidió retirar las fotos de montaña del preview, bajar el encuadre de las otras dos, reducir el desenfoque, añadir 20250417_110257_Original en horizontal y reducir a la mitad el tinte naranja. Se retiraron 9293 y 0119 de las rutas y los controles de imágenes y terracota, conservando sus archivos para los usos existentes fuera de estas pruebas. Quedan 0028, 0080 y portico, más las dos variantes de papel. Los índices mantienen 0028; hay 11 rutas de desarrollo en total.

0028 y 0080 pasan a posición vertical del 72 %, mostrando una zona más baja de la imagen donde el recorte lo permite. El desenfoque baja de 6 a 3 px en color y de 5 a 2,5 px en terracota. Para reducir realmente el tintado, se conserva la foto en color y se aplica una capa naranja al 50 % mediante mezcla de color, separada de la veladura de contraste; se retiró el tratamiento anterior que teñía toda la luminosidad.

La variante portico usa una adaptación horizontal generada con la herramienta imagegen integrada a partir de `fotos/Fotos/Instalaciones/Paisaje/20250417_110257_Original.JPG`. Se recortó gran parte del cielo y se ampliaron los laterales con vegetación y suelo; es una imagen provisional con intervención de IA y no reemplaza el original. El PNG y el prompt exacto se guardaron en `../outputs/diseno-nosotros/20250417_110257-horizontal-ia.png` y `.prompt.txt`. El derivado de preview `src/assets/medios/c17-nosotros-portico-horizontal-ia.webp` mide 1672×941 px y pesa 607.564 bytes. La barra de revisión identifica la ampliación con IA. Está disponible en `imagenes/portico/` y `terracota/portico/`, conservando el contexto de Propuestas y la composición A.

`npm run verify`: 68/68 pruebas y tipos sin diagnósticos. Chromium recorrió las 11 rutas en 1440×900, 1024×768, 390×844 y 320×568: imágenes cargadas, filtros reducidos, tinte al 50 %, posición al 72 % en los recortes seleccionados, texto completo y ausencia de desbordes. Las cuatro rutas retiradas devuelven 404; los originales siguen disponibles en sus otros usos. Sin JavaScript y principal sin cambios. Se inspeccionaron la imagen generada y capturas de la nueva foto en escritorio y celular, además del tintado reducido. El derivado y las rutas de preview no aparecen en el build público. Guía visual actualizada; sin commit, push ni merge.

#### Tres finalistas y travesaño del pórtico a media altura

Franco pidió bajar la parte superior del portón hasta aproximadamente la mitad de la foto, debajo del título, y retirar el papel normal, la foto del bosque y todas las teñidas de naranja. Se redujo el comparador a papel con luz, 0080 y pórtico; el índice abre papel iluminado y el índice fotográfico abre 0080. Se eliminaron las rutas descartadas, el import de 0028 y los estilos/opciones de tintado. No se borraron los originales usados por otras secciones.

Mediante imagegen integrada se creó una segunda versión horizontal del pórtico, ampliando el bosque superior y bajando el travesaño a aproximadamente el 54 % de la altura del archivo. Conserva la geometría y el carácter fotográfico de la entrada. El PNG y el prompt exacto están en `../outputs/diseno-nosotros/20250417_110257-horizontal-ia-v2.png` y `.prompt.txt`; el derivado activo `src/assets/medios/c17-nosotros-portico-horizontal-ia-v2.webp` mide 1672×941 px y pesa 592.674 bytes. Se retiró el derivado v1 del código, manteniendo sus PNG y el original fuera del repositorio como historial. La ampliación con IA continúa identificada como provisional en los controles.

`npm run verify`: 68/68 pruebas y tipos sin diagnósticos. Chromium recorrió las cinco rutas en 1440×900, 1024×768, 390×844 y 320×568, comprobando tres opciones, cuatro tarjetas de contexto, relato completo, ausencia de desbordes y papel con luz. Una medición de la banda naranja del archivo confirmó el travesaño cerca de la mitad y su proyección debajo del título en todos los tamaños. Las rutas eliminadas devuelven 404 y la principal conserva su sección anterior. Capturas de escritorio y celular inspeccionadas. Guía visual actualizada; sin commit, push ni merge.

#### Altura intermedia del pórtico

Franco indicó que la segunda versión dejaba el portón demasiado abajo y pidió un punto intermedio respecto de la primera. Se generó una v3 con imagegen integrada y se ajustó el recorte del fondo para ubicar el travesaño aproximadamente en el tercio superior visible de la sección. En escritorio se alinea el fondo abajo; en celular usa un 110 % de altura y posición vertical del 95 %. Se conserva el tamaño y la ubicación del retrato, el título y los párrafos, junto con las otras dos opciones de fondo.

La edición tuvo un borrador demasiado alto y una segunda corrección para obtener el encuadre seleccionado; ambos prompts exactos están en `../outputs/diseno-nosotros/20250417_110257-horizontal-ia-v3.prompt.txt`. El PNG seleccionado se guarda junto a ese archivo. El derivado activo `src/assets/medios/c17-nosotros-portico-horizontal-ia-v3.webp` mide 1672×941 px y pesa 531.184 bytes. Se retiró del repo el derivado v2; sus PNG y el original se conservaron fuera del repo.

`npm run verify`: 68/68 pruebas y tipos sin diagnósticos. Chromium midió la banda naranja y su posición proyectada en 1440×900, 1024×768, 390×844 y 320×568, comprobando la altura intermedia, el texto completo y las tres opciones conservadas. Las mediciones esperan a que termine el encuadre automático de la preview para evitar comparar posiciones de scroll distintas. Capturas de escritorio y celular inspeccionadas. La principal sigue intacta. Guía visual actualizada; sin commit, push ni merge.

#### Pórtico aplicado y comparación de párrafos en PNG

Franco aprobó aplicar el pórtico tal como estaba en la preview y pidió variantes más llamativas para los párrafos, solo en PNG. Se extrajo la composición aprobada a `src/components/EscenaNosotros.astro`, compartida por `Nosotros.astro` y el wrapper de pruebas `NosotrosFondos.astro`. La principal de desarrollo muestra ahora el retrato centrado, título detrás y pórtico v3 con el mismo encuadre, desenfoque y disposición. Se conservan los filtros editoriales para el build público y los recursos provisionales no se aprueban automáticamente. No se añadió espacio entre Propuestas y Nosotros.

Se generaron tres comparaciones con escritorio y celular en `../outputs/diseno-nosotros/parrafos/nosotros-parrafos-{a,b,c}.png`: A, cuerpo grande en Bricolage; B, arranques destacados en Bricolage y cuerpo DM Sans; C, bloques crema con texto tinta. Los textos permanecen íntegros. Los estilos se inyectaron únicamente en el navegador para las capturas y no se aplicaron a la principal. Queda pendiente la elección de Franco.

Verificación: el test de integración falló primero al exigir la nueva escena y el pórtico; tras implementarlos, `npm run verify` pasó 68/68 pruebas y tipos sin diagnósticos. Chromium comprobó igualdad entre principal y preview, fondo correcto, unión sin separación añadida y ausencia de desbordes en 1440×900, 1024×768, 390×844 y 320×568, además de contenido presente sin JavaScript. Los PNG se inspeccionaron visualmente y sus textos y límites se comprobaron en 1440×900, 390×844 y 320×568. Guía visual actualizada; sin commit, push ni merge.

#### Papeles rugosos y énfasis de palabras en escritorio

Franco eligió seguir la dirección de bloques de papel con la textura rugosa exacta del fondo de la página. Pidió dividir el lado derecho en un papel con «Somos una familia con 15 años en el rubro.» y otro inferior con el resto, y comparar formas de resaltar palabras. La adaptación móvil queda para una ronda posterior por pedido explícito.

Se generaron cuatro PNG de escritorio en `../outputs/diseno-nosotros/papeles-enfasis/nosotros-enfasis-{a,b,c,d}.png`: A, colores y peso; B, marcador; C, contraste con Bree Serif; D, bandas sólidas de color. Todos conservan el pórtico aprobado, el retrato y tres papeles. Reutilizan en el navegador el render original `--papel-textura`, sin generar un material distinto. El texto abreviado con «15 años» solo afecta estas capturas; el catálogo no fue modificado. Los estilos y el HTML se inyectan temporalmente mediante `../tmp/nosotros-papeles-enfasis.cjs`, fuera de la aplicación.

Se comprobaron textura compartida, textos íntegros, tres papeles sin recortes ni superposición con el retrato en 1440×900 y 1024×768. PNG inspeccionados visualmente. No cambia código de producción ni comportamiento; no se agregan pruebas de implementación ni se repite el build por estas capturas aisladas. Guía visual actualizada. Pendiente elegir énfasis, aplicar escritorio y diseñar móvil. Sin commit, push ni merge.

#### Comparación combinada A+B para los papeles de Nosotros
Franco pidió una preview con la trayectoria como en A y el resto como en B. Se generó `../outputs/diseno-nosotros/papeles-enfasis/nosotros-enfasis-ab.png`: «15 años» grande y naranja, otros destacados con marcador naranja/petróleo. Se conserva el papel rugoso original y la disposición de tres notas. Captura inspeccionada; comprobados textos íntegros, textura y límites en 1440×900 y 1024×768. Solo PNG de escritorio, sin modificar aplicación ni catálogo. Pendiente aprobación y diseño móvil. Sin operaciones Git.

#### Marcador de ubicación en la combinación A+B
Se compararon dos PNG adicionales con «Cacheuta, Mendoza» marcado en petróleo o naranja, manteniendo los demás destacados de A+B. Archivos `../outputs/diseno-nosotros/papeles-enfasis/nosotros-enfasis-ab-cacheuta-{petroleo,naranja}.png`. Verificados en 1440×900 y 1024×768: textos íntegros, textura compartida y papeles sin recortes. Solo capturas de escritorio, sin cambios en la principal. Elección pendiente.

#### Corrección: ubicación con color y peso
Franco aclaró que «Cacheuta, Mendoza» debe usar color y negrita de A, sin marcador. Se generaron dos PNG corregidos `../outputs/diseno-nosotros/papeles-enfasis/nosotros-enfasis-ab-cacheuta-color-{petroleo,naranja}.png`, conservando el resto de A+B. Inspeccionados y comprobados en 1440×900 y 1024×768, sin recortes. Las comparaciones previas de marcador quedan como historial; no representan el pedido vigente. Sin cambios en la aplicación, catálogo ni Git. Color pendiente de elección.

#### Preview naranja sin «ubicado»
A pedido de Franco se preparó solo la variante naranja, eliminando «ubicado» y manteniendo «Cacheuta, Mendoza» en una línea sin partir. PNG `../outputs/diseno-nosotros/papeles-enfasis/nosotros-enfasis-ab-cacheuta-naranja-linea.png`. Comprobados texto, una línea para la ubicación, textura y límites en 1440×900 y 1024×768. Solo preview: sin cambios en la principal ni catálogo. Sin operaciones Git.

#### Papeles A+B aprobados y aplicados a la principal
Franco aprobó implementar la última preview naranja sin «ubicado». `EscenaNosotros.astro` incorpora la variante opcional de tres papeles en escritorio: uno izquierdo y dos derechos, con el render original de textura compartida. Los dos párrafos semánticos siguen viniendo del catálogo. Se actualizó el texto editorial a «complejo recreativo y turístico en Cacheuta, Mendoza» y «familia con 15 años en el rubro», conservando el estado provisional para revisión con la dueña.

«Cacheuta, Mendoza» usa naranja y negrita sin marcador y no se parte en escritorio; «15 años» es grande y naranja; los demás destacados conservan los marcadores B. La variante se activa en la principal, mientras las rutas de comparación de fondos conservan su diseño anterior. Por debajo de 901 px los papeles y destacados no se aplican; se mantiene la presentación móvil previa, con los textos actualizados. Sin dependencias ni efectos añadidos. Se mantiene la exclusión de medios editoriales pendientes en el build público.

Verificación: baseline de las dos pruebas relacionadas verde; actualización de expectativas RED por texto anterior; implementación GREEN con `npm run verify`: 68/68, tipos sin diagnósticos y builds público/fixture correctos. Chromium comprobó tres papeles, textura original, textos íntegros, ubicación en una línea naranja, límites y ausencia de superposición con el retrato en 1920×1080, 1440×900, 1024×768 y 901×600. En 390×844 y 320×568 verificó fuentes, color y disposición móvil previa sin papeles, sin desbordes. Contenido presente sin JavaScript. Capturas `../outputs/diseno-nosotros/papeles-enfasis/aplicado-{1440,390}.png` inspeccionadas. Guía visual actualizada. Sin commit, push ni merge.

Franco también consultó cómo trabajar en dos chats en paralelo. Se propone un worktree y rama por chat, puertos diferentes, tareas delimitadas y un único responsable de integración. Es una recomendación pendiente de organizar; no se crearon worktrees, ramas ni chats, ni se modificaron las reglas Git.

#### Composiciones móviles de Nosotros con fotografía vertical original
Franco pidió terminar Nosotros antes de dividir el trabajo en chats. Para móvil solicitó partir de la foto vertical original y resolver el corte inferior del retrato. Se prepararon tres composiciones en `../outputs/diseno-nosotros/mobile/nosotros-mobile-{a,b,c}.png`: A, retrato apoyado en el borde de una base de papel con relato debajo; B, texto primero y retrato al pie de toda la sección; C, retrato a la derecha, notas a la izquierda y papel por delante del corte inferior. Los PNG comparan 390 y 320 px de ancho mostrando la sección completa.

Se usa `fotos/Fotos/Instalaciones/Paisaje/20250417_110257_Original.JPG` mediante encuadre CSS, sin regeneración ni modificación del original. Se reutilizan el retrato provisional existente, la textura real del shader y el texto/énfasis aprobados. A y B priorizan lectura y requieren más recorrido en celulares pequeños; C es más compacta y reduce el ancho de las notas. Script aislado `../tmp/nosotros-mobile-opciones.cjs`; no hay rutas ni cambios de código de producción. Textos íntegros, ausencia de desbordes y apoyo del retrato comprobados en 390×844 y 320×568; capturas inspeccionadas. Guía visual actualizada. Pendiente elección y aplicación móvil. Sin operaciones Git ni preparación de trabajo paralelo.

#### Iteración móvil A sin papel sobre papel
Franco indicó que B alejaba demasiado el retrato del comienzo y pidió desarrollar A. Conserva título y retrato arriba, cortado por el bloque siguiente; rechaza los papeles individuales sobre una base de papel. Se prepararon cuatro PNG con la misma cabecera y foto vertical original: `nosotros-mobile-a-papel.png`, un solo papel con texto libre; `nosotros-mobile-a-petroleo.png`, base continua petróleo; `nosotros-mobile-a-naranja.png`, base naranja; `nosotros-mobile-a-editorial.png`, crema liso y trayectoria centrada con «15 años» grande. Carpeta `../outputs/diseno-nosotros/mobile/`.

Todas eliminan fondos, sombras y rotaciones individuales del texto. Se conservan las frases aprobadas y se adaptan los destacados al contraste de cada fondo. En 390 y 320 px se comprobaron textos íntegros, límites, ausencia de tarjetas individuales y retrato apoyado en el borde. Las secciones miden entre 620 y 724 px de alto según variante y ancho; en celulares pequeños requieren scroll. Capturas inspeccionadas. Script fuera de la aplicación `../tmp/nosotros-mobile-opciones.cjs`; no cambia la principal ni desktop. Guía visual actualizada, elección pendiente. Sin operaciones Git.

#### A móvil descartada; nueva exploración de C a pantalla completa
Franco descartó A móvil y pidió evaluar C antes de elegir B. Quiere que el fondo y el retrato lleguen al borde inferior de la pantalla, eliminando el bloque inferior de corte. Se explica la diferencia entre altura de escena y altura del PNG, y los compromisos de recortar hombro/brazo fuera del lateral, usar un retrato de encuadre vertical más largo o mantener una escena fija mientras avanzan los textos. Son opciones de diseño pendientes de elección. No se generaron nuevas imágenes ni se cambió la aplicación o Git. KB actualizada con la dirección vigente; variantes anteriores conservadas como historial.

#### C móvil: prueba del recorte lateral sin generar retrato
Franco pidió probar primero la estrategia de desplazar y recortar lateralmente el PNG actual; si funciona, no sería necesario crear otro retrato. No reabre la composición A móvil descartada. Se añadió la variante aislada `c-lateral` al generador fuera del repo: original vertical de fondo hasta abajo, tres papeles de ancho 55 % a la izquierda, retrato anclado abajo y centrado en el 76 % del ancho. La altura usa el menor valor entre alto de sección menos 94 px y 170vw, preservando proporciones y limitando el tamaño de cara en celulares altos.

PNG de comparación `../outputs/diseno-nosotros/mobile/nosotros-mobile-c-lateral.png` (390 y 320 px); capturas individuales adicionales para 390×700 y 430×932. Se comprobaron texto íntegro, límites, fondo continuo, anclaje inferior y ausencia del bloque de corte en cuatro tamaños. La cara y las capturas se inspeccionaron visualmente tras reducir la escala inicial excesiva. La sección mide el alto de pantalla en los tamaños grandes y 599 px en 320×568 para no recortar el texto. Sin generación de imágenes, cambios de producción, Git ni worktrees. KB actualizada; aprobación pendiente.

#### C móvil con retrato de encuadre largo generado
Franco consideró demasiado grande el retrato de la prueba lateral y autorizó generar el encuadre largo, con un desplazamiento moderado hacia la derecha. Se usó la herramienta integrada imagegen, con `c15-nosotros-retrato.webp` como referencia de identidad, pose, remera y luz. La ampliación transparente añade la parte inferior del cuerpo con jean y manos relajadas delante; es material provisional. Original generado copiado a `../outputs/diseno-nosotros/mobile/retrato-largo-provisional-ia.png` (793×1983, alpha) y prompt exacto guardado en `.prompt.txt`, sin reemplazar el retrato anterior.

Se prepararon dos comparaciones: `nosotros-mobile-c-largo-aire.png`, con columna de textos al 62 % y papeles repartidos verticalmente; `nosotros-mobile-c-largo-grupo.png`, con columna al 59 % y los tres papeles agrupados. Ambas usan el retrato centrado en el 79 % del ancho y apoyado abajo, sin bloque inferior de corte. El tamaño de rostro se reduce por el encuadre más largo; la foto vertical original sigue como fondo continuo. Cada PNG compara 390 y 320 px. Verificados también 390×700 y 430×932: textos íntegros, sin desbordes, fondo y retrato hasta el borde inferior. En el celular pequeño las secciones crecen a 578 y 602 px para preservar lectura. Capturas inspeccionadas.

Todo sigue en el generador aislado `../tmp/nosotros-mobile-opciones.cjs`, variantes `c-largo-aire` y `c-largo-grupo`. No hay cambios en la principal o desktop ni operaciones Git. KB actualizada; elección pendiente.

#### Regreso a B móvil con el retrato corto y textos centrados
Franco pidió volver a B con el retrato anterior y ajustar la preview: retrato algo mayor, papelitos más chicos, portón más abajo y todos los textos centrados. Se creó la variante aislada `b-ajustada`. El retrato pasa de 290 a 325 px y de 260 a 292 px en el celular pequeño (aproximadamente +12 %); los papeles reducen ancho mediante márgenes de 34/28 px, relleno de 12 px y tipografía de 15,5 px. El papel intermedio queda centrado y todos los textos usan alineación central. El fondo original pasa de posición inferior al 75 %, desplazando el portón hacia abajo sin modificar la imagen.

PNG `../outputs/diseno-nosotros/mobile/nosotros-mobile-b-ajustada.png`, con 390 y 320 px de ancho. Verificados textos completos, ausencia de desbordes, alturas del retrato, alineación central, encuadre del fondo y separación entre relato y retrato. Altos de sección: 773 y 751 px; el celular pequeño necesita scroll. Captura inspeccionada. No se generó material adicional y el retrato largo queda como historial sin uso en esta variante. KB actualizada con B como dirección vigente; pendiente aplicar tras revisión. Sin cambios de producción o Git.

#### B móvil aprobada e integrada en la principal
Franco aprobó la preview B ajustada y pidió aplicarla. `EscenaNosotros.astro` incorpora la variante móvil B únicamente cuando la principal proporciona el fondo vertical y el contenido de papeles. Conserva el retrato corto, con alturas 325/292 px, tres papeles compactos centrados y portón al 75 %. El marcado sigue teniendo dos párrafos semánticos; sus fragmentos se disponen visualmente en tres papeles. Desktop conserva su distribución y fondo horizontal. Las rutas previas de comparación no cambian.

Se creó `src/assets/medios/c17-nosotros-portico-vertical.webp` desde la foto original `20250417_110257_Original.JPG`, normalizando orientación y optimizando a 1200×1539 WebP (418.792 bytes), sin generación ni modificación del original. Se carga mediante import condicional de desarrollo en `Nosotros.astro`, respetando la política editorial pública existente. El fondo móvil usa altura del 115 % y posición al 75 %; en anchos de tablet usa cover para no dejar bandas vacías.

La primera revisión de navegador detectó que el background-image inline del fondo horizontal prevalecía sobre la regla móvil. Se corrigió pasando los dos recursos a variables CSS y dejando la selección en la hoja por breakpoint. La revisión posterior confirmó el fondo vertical real en seis tamaños y el fondo/disposición desktop anteriores.

Verificación final: `npm run verify` pasó 68/68 pruebas y tipos sin diagnósticos, incluidos builds público y fixture aprobado. La prueba de integración exige el diseño móvil B y su recurso vertical; el build público comprueba que ese recurso pendiente no se distribuya. Chromium comparó geometría y estilos desktop con la base anterior en 1440×900, 1024×768 y 901×600, sin diferencias. En 390×844, 320×568, 430×932, 390×700, 768×1024 y 900×650 comprobó tres notas centradas, textos completos, textura, imagen de fondo correcta, retrato al pie sin tapar el relato y ausencia de desbordes. Se comprobó contenido sin JavaScript. Capturas aplicadas en `../outputs/diseno-nosotros/mobile/b-aplicada-{390,320}.png` inspeccionadas.

| Tarea | Prueba | Baseline | RED | GREEN | Casos adicionales |
| --- | --- | --- | --- | --- | --- |
| Integrar B móvil | `tests/sitio.test.mjs`, integración | Principal previa verde | Falta diseño móvil y recurso vertical | 68/68 + tipos | Público sin recurso pendiente; seis tamaños móviles/tablet, tres desktop y sin JS |

KB actualizada: B móvil ya aplicada y exploraciones previas identificadas como historial. Sin commit, push, merge, ramas ni worktrees nuevos.

#### Papeles blancos y texto centrado también en escritorio
Franco pidió cambiar los tres papeles de Nosotros a blanco conservando la textura, en móvil y desktop, y centrar el texto de desktop como en móvil. `EscenaNosotros.astro` comparte ahora el fondo blanco de las notas, con el mismo render rugoso existente, mezcla de luminosidad para quitar el tinte crema y una veladura blanca. No se agrega ni se genera otra textura. El centrado se aplica también al grupo de estilos desktop. El fondo crema general, textos, destacados, retrato y encuadres conservan sus ajustes.

`npm run verify`: 68/68, tipos sin diagnósticos y builds correctos. Es un cambio CSS reversible sin comportamiento nuevo: se reutilizan las pruebas existentes y se verifica visualmente en navegador. Chromium comprobó tres papeles con fondo blanco, textura compartida activa, mezcla neutra y texto centrado en 1440×900, 1024×768, 390×844 y 320×568, sin desbordes. Capturas `../outputs/diseno-nosotros/papeles-blancos/nosotros-{1440,390}.png` inspeccionadas. KB actualizada. Sin commit, push ni merge.

#### Blanco más limpio y preview de luz de fondo
Franco percibió el blanco anterior como azulado y pidió blanco más puro. La veladura blanca sobre la textura pasa del 40 al 80 % en `EscenaNosotros.astro`, manteniendo la mezcla de luminosidad que neutraliza el tinte crema. La corrección está aplicada en ambos tamaños, con textura más sutil y sin alterar los textos ni el fondo general.

También pidió una preview PNG de luz similar a la explorada sobre papel naranja, en desktop y móvil. El script aislado `../tmp/nosotros-luz-preview.cjs` añade temporalmente una iluminación radial cálida detrás del retrato: centrada en escritorio y desplazada hacia la parte inferior en B móvil. Está detrás del retrato, el título y los papeles. No se aplicó a la principal ni se agregó una ruta. Comparación combinada `../outputs/diseno-nosotros/luz-fondo/nosotros-luz-desktop-mobile.png`; capturas completas `luz-1440.png` y `luz-390.png`, con bases sin luz guardadas para comparar.

`npm run verify`: 68/68, tipos sin diagnósticos y builds correctos. Chromium revisó 1440×900, 1024×768, 390×844 y 320×568: textos, geometría y notas iguales antes/después de la luz, sin desbordes. Se muestreó el fondo de los tres papeles en las capturas: RGB iguales entre sí, de 244 a 247 en los puntos medidos, confirmando un blanco claro neutro sin dominante azul. Captura combinada inspeccionada. KB actualizada; iluminación pendiente de elección. Sin Git, dependencias, nuevos medios de IA ni cambios en los originales.

#### Iluminación aplicada, blanco máximo y retirada de todas las rutas de prueba
Franco aprobó la iluminación, pidió eliminar todas las rutas de prueba y priorizar la máxima blancura de los papeles con un PNG antes/después. Se capturó la principal antes de editar. `EscenaNosotros.astro` incorpora exactamente la iluminación radial cálida elegida para escritorio y B móvil. La veladura blanca pasa del 80 al 98,8 % (#fffffffc): el relieve queda casi imperceptible y el papel se ve prácticamente blanco puro, con mezcla de luminosidad para evitar dominantes.

Se eliminaron los generadores de rutas `src/pages/pruebas/[prueba].astro` y `src/pages/pruebas/nosotros/[...variante].astro`, junto con su componente exclusivo `src/components/pruebas/NosotrosFondos.astro`. Son 18 accesos: 13 comparaciones de propuestas y cinco de Nosotros. Se retiró además el selector de fondo por query; `FondoPagina.astro` siempre activa el papel aprobado. Los recursos de topografía quedan conservados para el posible uso futuro ya acordado. No se borraron las capturas, originales, pruebas funcionales ni el aviso de licencia React Bits que usa el apilado principal.

Verificación: baseline de rutas retiradas verde; expectativa nueva RED con /pruebas/propuestas-stack2 devolviendo 200; tras eliminar los accesos, `npm run verify` pasó 68/68 y tipos sin diagnósticos, con builds correctos. Chromium comprobó los 18 accesos con 404 y `?fondo=curvas` sin activar variante. En 1440×900, 1024×768, 390×844 y 320×568 verificó la luz aplicada, textos y disposición conservados, papeles centrados y ausencia de desbordes. Muestras del papel antes: RGB 244–246; después: RGB 254/254/254, sin dominante. Capturas inspeccionadas.

Comparaciones reales en `../outputs/diseno-nosotros/final-blanco/antes-despues-desktop.png` y `antes-despues-mobile.png`; incluyen el cambio de blanco y la iluminación. Se conservaron las capturas individuales y las mediciones previas. Scripts aislados `../tmp/nosotros-final-antes-despues.cjs` y `nosotros-comparacion-png.cjs`. KB actualizada con iluminación aplicada y referencias históricas a rutas retiradas. Sin commit, push ni merge.

#### Tres contornos de cartel comparados en PNG
A pedido de Franco, se compararon A, esquinas recortadas; B, papel rasgado; C, recorte manual suave. Generación aislada en `../tmp/nosotros-formas-carteles.cjs`, con capturas en `../outputs/diseno-nosotros/formas-carteles/carteles-{a,b,c}.png`. Cada lámina incluye desktop 1440 px, móvil 390 px y detalle de un cartel. También se comprobó en 320 px.

Los contornos se construyen con clip-path CSS o SVG sobre una capa de fondo, dejando el texto sin recortar y conservando su composición. La sombra acompaña la silueta mediante drop-shadow. No hay imágenes generadas, dependencias, componentes o rutas nuevas. Browser QA verificó contenido y geometría iguales a la base en las nueve combinaciones y contornos/textura activos; PNG inspeccionados visualmente. No se repitió el build porque no cambió código de la aplicación. KB actualizada; elección pendiente. Sin operaciones Git.

#### B rasgado más suave aprobado y aplicado
Franco eligió B y pidió reducir un poco la irregularidad. Se aplicó en `EscenaNosotros.astro` un contorno CSS con desviaciones de aproximadamente 0,4 a 2,2 px, inferiores a las de la preview B inicial. El recorte se limita a una capa `::before` del fondo; el texto conserva su caja sin clip. Las orientaciones del fondo varían entre los tres papeles y la sombra sigue la silueta mediante drop-shadow. Se mantienen blanco máximo, textura mínima, luz, destacados, fuentes y dimensiones. No hay JavaScript, dependencias, recursos o rutas nuevos.

Verificación: `npm run verify` pasó 68/68, tipos sin diagnósticos y builds correctos. Se guardó una base de geometría y contenido antes del cambio; Chromium comparó la implementación en 1440×900, 1024×768, 390×844 y 320×568, confirmando igualdad de posiciones, tamaños y textos, contornos activos y ausencia de desbordes. También se comprobó el contorno y el contenido sin JavaScript. Capturas `../outputs/diseno-nosotros/formas-carteles/b-suave-aplicado-{1440,390}.png` inspeccionadas. QA aislada en `../tmp/carteles-b-suave-qa.cjs`. Es un ajuste visual: se reutilizaron las pruebas existentes sin agregar tests que repliquen el CSS. KB actualizada con la selección aplicada. Sin operaciones Git.

#### Punto de control para continuar desde OpenCode CLI — 04/12/2026

Franco autorizó guardar el avance actual y preparar la continuidad desde OpenCode. El README enlaza ahora al registro vigente y explica la carpeta contenedora `ElCamello/`, el repositorio `web/`, los materiales externos, el flujo interactivo por secciones y la comprobación de herramientas del nuevo agente. No se modificaron las reglas de AGENTS/CLAUDE ni la implementación visual durante esta preparación.

Se conserva la rama `feature/change_17` y C-17 permanece en curso. El punto de control incluye la implementación aprobada, sus recursos, licencias, pruebas y documentación acumuladas. No se archiva el change ni se integra a main; el traspaso no supone publicar la web. La portada y la revisión editorial final mantienen sus pendientes.

Verificación previa al commit: `npm run verify` pasó 68/68, con cero errores, advertencias o hints de Astro y ambos builds correctos. La primera ejecución restringida pasó tipos y builds, pero tres pruebas de desarrollo no pudieron conectarse a localhost por EACCES; se repitió con acceso al servidor local y pasó completa. La revisión de formato del contenido preparado detectó espacios finales en el bundle externo Paper Shaders y la licencia original de Bree Serif: se conservan esos recursos sin alterar. Se retiró una línea vacía final sobrante de una prueba propia. No se añadieron pruebas para esta actualización documental ni se repitió la revisión visual, ya que no cambia la interfaz. El commit guarda el punto de control; no incluye push ni merge.

#### Nosotros cerrado visualmente en escritorio y móvil — 04/12/2026

Franco confirmó: «Doy por cerrada la sección Nosotros en mobile y desktop». Se da por terminada la revisión visual de esta sección con la implementación existente: pórtico e iluminación cálida, retrato corto, tres papeles prácticamente blancos, textos centrados y borde rasgado suavizado; B ajustada es la composición móvil definitiva. No se modifica el código ni se extienden estas decisiones a otra sección.

Se actualizan la guía visual, el README y la secuencia vigente de CHANGES. La guía aclara el carácter histórico de las exploraciones móviles y corrige las referencias que aún presentaban rutas de comparación como disponibles. Se conservan los antecedentes y las capturas. El cierre visual no aprueba los datos comerciales o medios provisionales, no publica la web y no cierra C-17, que sigue en curso en `feature/change_17`.

#### Chrome DevTools MCP en OpenCode y aclaración de Playwright — 04/12/2026

A pedido de Franco se agrega `web/opencode.json` y la configuración local adaptada `../opencode.json`, fuera de Git, reutilizando `.codex/chrome-devtools.mjs` y los recursos externos existentes. No se instalan dependencias ni se modifica configuración global. `opencode mcp list` confirma Chrome DevTools conectado desde ambas raíces, junto a Context7 y Engram. La conexión directa confirma inicialización, 33 herramientas y navegador operativo.

La primera captura real fue bloqueada porque `outputs/` no estaba entre las raíces de archivos. El lanzador ahora declara exclusivamente `web/` y `../outputs/` como raíces adicionales, conservando el aislamiento y sin acceso irrestricto. Base del lanzador 2/2; nueva prueba de raíces en RED y luego 3/3 GREEN. Se verificaron el sitio y las capturas mediante llamadas MCP en 1440×900 y 390×844 con emulación móvil/táctil: tres papeles centrados y sin desbordes horizontales. Imágenes inspeccionadas en `../outputs/devtools-opencode-{1440,390}.png`. Esta comprobación acredita la conexión y la captura; no cambia ni reabre el diseño aprobado de Nosotros.

Playwright MCP no fue seleccionado: la CLI y los scripts Node que importan Playwright desde `../tmp/herramientas-Playwright/node_modules/playwright` sí se han usado para QA y previews. Se actualizan las guías de herramientas y el README con esta distinción y las rutas de configuración de OpenCode. Las herramientas nativas nuevas requieren reiniciar OpenCode y comprobar su exposición en el nuevo turno. No se repite `npm run verify` porque la aplicación no cambia; la integración del lanzador se verifica con sus pruebas y las llamadas reales al navegador. Sin commit, push, merge ni archivo de C-17.

#### Ubicación · preview A en iteración — 04/12/2026

Franco confirmó la dirección escrita «Ruta Panamericana 5507, Cacheuta, Mendoza»; se actualizó el catálogo. Las indicaciones y la verificación del acceso físico permanecen pendientes. La preview A, aislada en `../outputs/ubicacion/a.html` y su CSS compartido fuera del repositorio web, presenta papel naranja y mapa enmarcado, dirección y texto a la izquierda en escritorio y textos centrados en móvil. Se quitó el botón externo duplicado y se conservó intacto el mapa interactivo con sus controles. Esta dirección visual sigue en iteración y **no se aplicó a la principal**; no implica aprobación visual ni cierre de C-17.

Se ajustaron las expectativas existentes que suponían la dirección pendiente: `node --test tests/informacion.test.mjs tests/contenido.test.mjs` pasó 21/21. La preview se comprobó en 1440×900, 390×844 y 320×568: dirección exacta, sin botón externo, todos los textos centrados en móvil, mapa a la derecha en escritorio y sin desbordes horizontales. Capturas inspeccionadas en `../outputs/ubicacion/a-iteracion-{1440,390}.png`, conservando las primeras comparaciones. `git diff --check` sin errores. Sin commit, push ni merge.

#### Ubicación · ajuste de preview A

Franco eligió el marco de papel para la preview y pidió hacerlo más grueso, agrandar el título y reducir la dirección para mantener ambos textos en una línea. La preview usa papel por defecto, con relleno de 24 px en escritorio y 18 px en móvil; las otras consultas históricas se conservan. Se comprobó la geometría real del texto y el marco en 1440, 1920, 390, 320, 800 y 801 px. Capturas nuevas: `../outputs/ubicacion/a-papel-grueso-{1440,390}.png`. No se aplicó a la principal; Ubicación y C-17 siguen en revisión.

#### Ubicación · comparación de contraste del papel

Se redujo el marco de papel de la preview A a 20 px en escritorio y 15 px en móvil. Para distinguirlo del mapa claro se prepararon tres comparaciones con idéntica geometría: crema con filo interior petróleo, papel petróleo y papel naranja con filo tostado. Las láminas de escritorio y móvil están en `../outputs/ubicacion/contraste/`. El crema sin filo sigue por defecto; la elección de contraste y color está pendiente. No se aplicó a la principal.

Chromium verificó las tres variantes y el default en 1440 × 900, 390 × 844, 320 × 568 y 801 × 900: mapa cargado, geometría idéntica, grosor, título y dirección en una línea sin desborde y centrado móvil. Se capturaron las tres comparaciones; queda pendiente su revisión visual. No se ejecutó `npm run verify` porque no cambió la aplicación.

#### Ubicación · filo aprobado y comparación de dirección — 04/12/2026

Franco aprobó el marco crema con filo petróleo como predeterminado de la preview A, manteniendo los 20 px en escritorio y 15 px en móvil. Se preservan las consultas históricas. La dirección confirmada incorpora un pin y se proponen tres tratamientos aún sin elección: sin fondo, etiqueta de papel crema y cinta petróleo. El default usa pin sin fondo como base de comparación. Láminas en `../outputs/ubicacion/direccion/`; no se aplicó a la principal ni se cambió el párrafo de traslado.

Chromium verificó las tres variantes y el default en 1440 × 900, 390 × 844, 320 × 568 y 801 × 900: dirección exacta en una línea, pin, centrado móvil, ausencia de desborde, marco y geometría iguales entre variantes; la consulta histórica combinada también funciona. A 320 px, texto de 12 px y grupo de 273,52 px. El título conserva sus reglas. El mapa cargó en la comprobación; la revisión visual de las láminas y C-17 siguen pendientes. No se ejecutó `npm run verify` porque no cambió la aplicación.

#### Ubicación · cinta aprobada y orden móvil — 04/12/2026

Franco eligió la cinta petróleo con pin para la dirección predeterminada de la preview A. En celular el orden visual pasa a título, dirección, mapa y párrafo, centrando los textos; en escritorio el párrafo permanece bajo la dirección, a la izquierda del mapa. El borrador dice «En todas nuestras propuestas ofrecemos como opcional traslado de ida y vuelta para tu grupo». Se conserva el marco aprobado y las consultas históricas. La preview sigue en iteración, sin aplicar a la principal; Ubicación y C-17 permanecen abiertos.

Chromium comprobó el mapa cargado y la composición en 1440 × 900, 390 × 844, 320 × 568 y 801 × 900: título y dirección en una línea con sus escalas, pin, marco de 20/15 px, texto exacto y sin desborde; en móvil el párrafo queda 27 px bajo el marco. La consulta histórica combinada sigue funcionando. Capturas nuevas: `../outputs/ubicacion/a-cinta-orden-{1440,390}.png`. No se ejecutó `npm run verify` porque no cambió la aplicación.

#### Ubicación · selección pendiente del ícono — 04/12/2026

Franco eligió el párrafo de la opción 2 con ícono y pidió combinarlo con el énfasis de la opción A: «traslado de ida y vuelta» en 1,16 em y peso 700. En escritorio el ícono debe centrarse verticalmente respecto del bloque de texto, no de la línea superior; en móvil, centrarse sobre el párrafo después del mapa. Pidió ver tres íconos encontrados antes de aplicar el tratamiento: bus-front, bus y van de Lucide Icons, gratuitos bajo licencia ISC; son alternativas gráficas, no vehículos confirmados. Comparación: `../outputs/ubicacion/iconos/iconos-comparacion.png`; fuentes y licencia en el mismo directorio. No se modificaron la preview base ni la aplicación; la elección del ícono y aplicación están pendientes.

#### Ubicación · ómnibus lateral aplicado en preview — 04/12/2026

Franco eligió el ómnibus lateral Lucide; se aplicó únicamente en la preview A la opción 2 combinada con el énfasis A, conservando el texto, la cinta, el marco y las comparaciones históricas. La licencia ISC acompaña el ícono. La aplicación principal no cambió; Ubicación y C-17 siguen abiertos.

QA en 1440 × 900, 390 × 844, 320 × 568 y 801 × 900: SVG cotejado con el original, texto y énfasis, dirección y título en una línea, orden, marco, ausencia de desborde y consultas históricas. La diferencia de centros entre ícono y bloque de texto fue 0 px en 1440 y 0,0078 px en 801. Capturas: `../outputs/ubicacion/a-omnibus-1440.png` y `../outputs/ubicacion/a-omnibus-390.png`. No se ejecutó `npm run verify` porque no cambió la aplicación.

#### Ubicación · diseño aprobado integrado en la principal — 05/12/2026

Franco autorizó aplicar toda la sección en la principal y eligió la combinación final exacta: **ómnibus petróleo sobre círculo crema**. Se actualizó también el predeterminado de la preview A, conservando sus consultas y capturas históricas. `src/components/Ubicacion.astro` reemplaza el paisaje por papel naranja, conserva el título en una línea y la dirección confirmada sobre cinta petróleo con pin, y añade el mapa oficial navegable con marco crema irregular de 20/15 px y filo interior petróleo de 2 px. No hay botón externo duplicado en el estado normal; se conserva una alternativa sin JavaScript.

El párrafo mantiene «En todas nuestras propuestas ofrecemos como opcional traslado de ida y vuelta para tu grupo», el énfasis de la opción A y el centrado del ícono respecto del texto en escritorio. En móvil el orden es título, dirección, mapa y párrafo, ahora también en el DOM, sin duplicaciones ni JavaScript de layout. El ícono usa el SVG lateral de Lucide con dibujo de 28 px dentro del círculo de 48 px; licencia en `public/iconos/lucide/LICENSE.txt`.

Los datos siguen centralizados: el embed confirmado debe corresponder al enlace confirmado de Maps; el texto del traslado es provisional con origen de C-17 y confirmación comercial pendiente. El lector público lo omite hasta su aprobación, mientras el desarrollo y el fixture confirmado permiten comprobar el diseño completo. Las pruebas cubren la vinculación del embed, la lectura editorial independiente y la integración en desarrollo y ambos builds. No se añadieron dependencias ni se modificó el diseño de otras secciones.

Verificación final ejecutada: `npm run verify`, **70/70 pruebas** y 72 archivos Astro revisados con **cero errores, advertencias o hints**, incluidos el build público y el fixture aprobado. La ejecución que terminó no permite acreditar una verificación baseline anterior a los cambios; no se declara como realizada. El script acotado `../tmp/ubicacion-cierre-rapido.cjs` comprobó la principal en 1440×900, 390×844, 320×568 y 801×900: título y dirección en una línea, colores exactos del ícono/círculo, grosor del marco, orden visual y semántico, texto íntegro y ausencia de desbordamiento horizontal. La diferencia de centrado fue 0 px en escritorio estándar y 0,0078 px a 801 px. Google Maps cargó en las dos capturas reales, inspeccionadas en `../outputs/ubicacion/principal-{1440,390}.png`.

Se completó la verificación en pasos acotados después de dos delegaciones interrumpidas por demora; no se atribuyen resultados de pruebas o interacciones al trabajo interrumpido. C-17 sigue abierto. Sin commit, push, merge ni archivo del change.

#### Ubicación · cinta sobre el mapa aprobada en escritorio; comparación móvil — 05/12/2026

Franco confirmó la opción A de escritorio: cinta de dirección centrada y superpuesta al borde superior del marco. El bus será naranja sobre el círculo crema. Antes de integrar en la principal, pidió dos previews exclusivamente móviles, con la cinta montada sobre el borde superior o sobre el inferior. Reutilizan `../outputs/ubicacion/a.html?franja=mapa&movil=superior` y `movil=inferior`, con estilos móviles acotados y el mismo escritorio aprobado. La elección móvil y la integración permanecen pendientes; los datos conservan sus estados editoriales.

#### Ubicación · cierre visual

Franco descartó las comparaciones móviles y eligió conservar la disposición y separación originales de la principal. Se aplican la cinta centrada sobre el borde superior del mapa en escritorio y el ómnibus naranja sobre círculo crema en ambos tamaños. Se retiran los activadores de esta comparación; los datos y medios conservan sus estados editoriales. La revisión visual de Ubicación queda cerrada y C-17 continúa abierto.

Verificación: `npm run verify` pasó 70/70 pruebas y Astro revisó 72 archivos sin diagnósticos. En la principal de desarrollo se comprobó a 1440×900 la cinta centrada sobre el marco sin tapar el mapa, y a 390×844 el orden original y el margen de 27 px antes del mapa. En ambas vistas el ómnibus es naranja y no hay desbordamiento horizontal.

#### Preguntas frecuentes · diseño de escritorio aplicado

Franco aprobó la referencia de hoja cuadriculada con dibujos y pidió integrarla. En escritorio se aplican hoja clara con bordes irregulares, cuadrícula de 32 px, título y preguntas en petróleo oscuro, tarjetas blancas, botones blancos con llenado existente y hover de escala 1,04. Los cinco dibujos suministrados en `../outputs/dibujos_extraidos/` se aislaron del fondo y el azul se convirtió al petróleo de la identidad; sus derivados WebP transparentes viven en `public/faq-dibujo-*.webp`. Acompañan suavemente los cambios de altura, también al cambiar de categoría. El controlador conserva la interacción existente y respeta movimiento reducido.

En móvil se mantiene la composición anterior, salvo los botones blancos y su hover compartido; el diseño móvil de la hoja y los dibujos queda pendiente de revisión con Franco. Los datos conservan sus estados editoriales y C-17 sigue abierto. `npm run verify` pasó 70/70 pruebas y Astro revisó 72 archivos sin diagnósticos. En Chromium a 1440×900 se comprobó la carga de los cinco dibujos, el título, el cambio de categoría, la apertura de respuesta y la animación de los dibujos; a 390×844 se comprobó la disposición móvil sin desbordes. A 801×900 se comprobaron el título y el cambio inmediato con movimiento reducido; se observó desbordamiento horizontal en otros bloques de la principal, fuera de FAQ.

#### Preguntas frecuentes · móvil petróleo y reinicio de respuestas

Franco eligió la versión móvil petróleo y pidió aplicar «Frecuentes» unos píxeles más pequeño. Se integró la hoja cuadriculada de 24 px, el título en dos líneas, montaña, interrogación y paleta centrada al pie, junto con tarjetas y categorías aprobadas. Escritorio conserva su composición de cinco dibujos. El diseño y los textos respetan los estados editoriales existentes.

También se corrigió el comportamiento de las categorías en móvil y escritorio: al volver a una categoría sus preguntas se muestran cerradas. Se cancelan las animaciones de respuesta en curso antes de reiniciar el panel, para evitar que una finalización tardía vuelva a abrir una pregunta. El caso se reprodujo antes del cambio y se cubrió con pruebas para movimiento normal y reducido. `npm run verify`: 72/72 pruebas y 73 archivos revisados sin diagnósticos. En Chromium se comprobó el ciclo abrir → cambiar → volver en 390×844 con movimiento reducido y 1440×900 con movimiento normal; en móvil se verificaron tres dibujos y categorías en una línea. C-17 sigue abierto.

#### Preguntas frecuentes · ajuste de escala de escritorio

A pedido de Franco, la hoja completa se reduce un 10 % y permanece centrada. Sobre esa escala se reducen el signo derecho un 10 % y el signo izquierdo y la paleta un 15 %; los botones de categorías se amplían un 15 %. Se ajustó el ancho interior para que el título conserve el centrado sin recortes. Móvil conserva sus medidas. Chromium comprobó 1440×900 y 801×900 en escritorio y 390×844 en móvil. `npm run verify`: 72/72 pruebas y 73 archivos sin diagnósticos.

Luego Franco pidió reducir el signo izquierdo otro 15 % sobre su tamaño anterior. Se aplicó solo en escritorio y se comprobó su ancho en Chromium a 1440×900.

En el siguiente ajuste de escritorio pidió reducirlo nuevamente un 15 %, ampliar la pelota de vóley un 10 % y reducir la paleta un 15 %, todos sobre sus tamaños inmediatamente anteriores. Se comprobaron las dimensiones y ausencia de desborde a 1440×900.

#### Preguntas frecuentes · cintas y relieve aprobados

Franco confirmó el relieve con sombra inferior reforzada, sombra superior mínima y cintas crema diagonales en las esquinas para escritorio. Para móvil eligió el mismo relieve con una cinta crema horizontal centrada. Se integraron como capas CSS decorativas en la principal, sin alterar textos, controles ni estados editoriales. Se retiraron las rutas y archivos de preview de FAQ; los dibujos originales suministrados y la referencia se conservan fuera del repositorio. C-17 sigue abierto.

Verificación: Astro revisó 73 archivos sin diagnósticos y 70 pruebas pasaron en la primera ejecución de `npm run verify`; los dos builds de la suite fallaron por recursos insuficientes del sistema. Tras cerrar las pestañas de preview, `node --test tests/sitio.test.mjs` pasó 5/5, incluidos ambos builds. Chromium comprobó dos cintas diagonales en 1440×900, una centrada en 390×844, color y sombra correctos, ausencia de desborde y cambio de categoría funcional en móvil.

#### Preguntas frecuentes · cierre visual

Franco aprobó centrar las preguntas y respuestas en escritorio y móvil y dio por cerrada visualmente la sección. El signo de apertura permanece a la derecha, con el texto centrado respecto de la tarjeta. Se retiró la ruta aislada de comparación. Los contenidos conservan sus estados editoriales y C-17 continúa abierto.

La principal se comprobó en Chromium a 1440×900 y 390×844: textos centrados en las tarjetas, respuestas centradas y sin desbordamiento. `npm run verify` se interrumpió inicialmente por falta de memoria en Astro Check; en un único reintento Astro revisó 73 archivos sin diagnósticos y pasaron 70 pruebas, pero los dos builds fallaron por recursos de memoria insuficientes. Los builds habían pasado en la verificación anterior, antes de este último ajuste CSS; no se atribuye ese resultado al estado posterior.

#### Orden de secciones y navegación

Franco decidió ordenar Nosotros, Ubicación, Contacto y Preguntas frecuentes. Ubicación queda agrupada bajo Nosotros en la navegación; Contacto conserva su acceso directo por su importancia para las consultas. Se mantienen los diseños y estados editoriales. Cuando Nosotros no se publica por su estado editorial, su enlace tampoco se muestra. C-17 sigue abierto.

#### Galería · cabecera aprobada aplicada

Franco aprobó integrar la composición de la preview: título y bajada en Bree Serif naranja, trazo aportado bajo el título, botón «Ver Todas» junto a él y dibujo de montañas y pórtico a la derecha en escritorio. En móvil el botón es compacto y se ocultan la bajada y el dibujo. El botón conserva su enlace y nombre accesible; la franja y sus estados editoriales se mantienen. Los originales están en `../outputs/galeria/` y los derivados transparentes en `public/galeria-trazo.webp` y `public/galeria-dibujo.webp`. El control de pausa se retiró solo de la franja de la principal; movimiento reducido conserva el recorrido manual. C-17 sigue abierto.

#### Galería expandida · interacción y acabado integrados

Franco aprobó el oscurecimiento intenso, el título y trazo crema y el regreso expansible petróleo. El título en móvil conserva posición y tamaño originales; en escritorio es un 15 % menor. Al señalar o tocar una foto, esta se ilumina y su columna se detiene; otro toque la reanuda. La selección de escritorio usa la imagen visible, estabiliza temporalmente el plano y actualiza el punto del cursor durante el movimiento, para evitar la desalineación anterior entre el contenedor y la imagen elevada. Las demás columnas siguen avanzando. El retorno conserva nombre accesible, foco y alternativa de movimiento reducido. C-17 sigue abierto.

Verificación: `npm run verify` pasó con 72/72 pruebas y 73 archivos Astro sin diagnósticos, incluidos ambos builds. En navegador se comprobó la selección de escritorio en 16 posiciones, mantenimiento y reanudación de columna, y en 390×844 la pausa y reanudación por toque.

#### Galería · hover de «Ver Todas» y cierre visual

Franco aprobó la máscara crema que nace desde la flecha y revela el texto petróleo, acompañada por una ampliación suave del botón del 5 % al interactuar. El efecto se aplica con hover, foco y pulsación; movimiento reducido cambia de estado sin transición. La revisión visual de Galería queda cerrada en móvil y escritorio. C-17 sigue abierto y los textos y medios conservan sus estados editoriales.

Verificación: `npm run verify` pasó con 72/72 pruebas y 73 archivos Astro sin diagnósticos, incluidos ambos builds. En la principal se comprobó la máscara y la escala al pasar el cursor a 1440×900, y el área táctil de 44 px y la ausencia de transición con movimiento reducido a 390×844. Se retiraron las previews de Galería de esta etapa y se detuvieron los servidores locales usados para la revisión.

#### Actividades · composición aprobada integrada

Franco pidió integrar la composición de escritorio y la variante móvil `actividades-espacio`: encabezado inicial, marco de papel rasgado con sombra inferior y cinta centrada, foto fija y lista que avanza naturalmente. Los nombres usan Bree Serif; el título sobre la cinta usa Patrick Hand, incorporada localmente con su licencia. En escritorio el foco sigue el centro de pantalla; en móvil usa la posición inicial de Caminata y transiciona gradualmente a la actividad siguiente. El marco es 16:9 en escritorio y cuadrado en móvil. La selección de revisión usa «Tobogán acuático»; los estados editoriales se conservan y el build público mantiene la alternativa sin medios pendientes. Instalaciones conserva su recorrido. Con movimiento reducido o sin JavaScript se ofrece la grilla estática.

Verificación: baseline anterior de recorrido 4/4; los casos nuevos de foco fallaron antes de implementar el contrato y pasaron después. En navegador se cotejaron medidas de la principal con las previews en 1440×900 y 390×844, foco móvil gradual y reversible, tamaños cuadrados también en 320×568, recorrido de Instalaciones y alternativa de movimiento reducido. Sin JavaScript se verificaron las diez figuras visibles y sin desborde dentro de Actividades; a 320 px la página completa presentó desborde horizontal fuera de esa sección, pendiente de análisis.

La primera ejecución de `npm run verify` terminó por falta de memoria durante Astro Check. En el único reintento Astro revisó 73 archivos sin diagnósticos y pasaron 70 pruebas, pero los dos builds fallaron por memoria. Ejecutados después por separado, los tests del build público y del build con datos aprobados pasaron 2/2. No se declara que una ejecución completa de `npm run verify` haya pasado en este estado.

#### Actividades · salida hacia Instalaciones

Franco señaló que el bloque naranja aparecía al empezar Metegol, antes de llegar a la última actividad. Se agregó una reserva de scroll adaptable después de la lista para que Instalaciones empiece a asomar cuando Ping-pong alcanza su foco máximo. La reserva forma parte del recorrido y permite que el marco continúe fijo; al volver hacia arriba, el comportamiento se revierte. No se añade a la grilla sin movimiento.

Verificación: caso nuevo de cálculo en `tests/recorrido.test.mjs`, RED antes del cambio y GREEN después. En navegador se comprobó el borde de entrada al enfocar Metegol y Ping-pong, y el retorno, en 1440×900, 390×844 y 320×568. En las tres vistas el bloque naranja llega al borde inferior al alcanzar el foco de Ping-pong. `npm run verify` pasó completo: 73 archivos Astro sin diagnósticos y 73/73 pruebas, incluidos ambos builds.

#### Actividades · foco al final de la lista

Franco pidió evitar que la lista siga subiendo y deje un vacío al final. La lista se fija cuando la última fila queda visible y el foco avanza progresivamente sobre las últimas actividades; al alcanzar Ping-pong, Instalaciones empieza a entrar. Durante la entrada, el foco se conserva en la última foto. El comportamiento se revierte al subir y no se aplica a la grilla sin movimiento.

Se verificaron la posición fija de la última fila, el avance y retorno del foco, la foto y la entrada naranja en 1440×900, 390×844 y 320×568. El caso nuevo de cálculo falló antes del ajuste y pasó después. `npm run verify` pasó completo: 73 archivos Astro sin diagnósticos y 74/74 pruebas, incluidos ambos builds.

#### Actividades · última fila más arriba

Franco pidió que la lista suba una fila más antes de detenerse, dejando la última actividad en la posición que ocupaba la penúltima y reduciendo el espacio inferior. El ajuste se limita al recorrido disponible en vistas pequeñas; el foco continúa hasta la última y el bloque naranja entra cuando alcanza el máximo. Se comprobó la posición, el foco, el retorno y la entrada naranja en 1440×900, 390×844 y 320×568. `npm run verify` pasó completo: 73 archivos Astro sin diagnósticos y 75/75 pruebas, incluidos ambos builds.

#### Actividades · salida móvil con la última actividad visible

Franco pidió que en móvil la lista siga subiendo hasta que Ping-pong llegue a la primera posición y al foco máximo. Desde ese punto, foto y lista salen juntas mientras el bloque naranja entra desde abajo; la última actividad permanece visible en vez de quedar tapada. El escritorio conserva su comportamiento anterior y la transición es reversible.

Los ocho casos de `tests/recorrido.test.mjs` pasaron; el caso nuevo falló antes del cambio y pasó después. En navegador se verificaron avance, retorno y visibilidad en 390×844 y 320×568, y la conservación de escritorio en 1440×900. La ejecución de `npm run verify` se detuvo al iniciar Astro Check por falta de memoria WebAssembly; un intento posterior de `npm run check` quedó interrumpido y otro falló por memoria. No se atribuye una verificación completa a este estado.

#### Actividades · restauración de la salida anterior

Franco descartó la salida móvil anterior y pidió volver a la variante donde la lista se fija al final y solo avanza el foco. Se restauró el mismo comportamiento de escritorio y móvil: Ping-pong queda en la posición anterior de Metegol, el foco continúa y el bloque naranja empieza a entrar al alcanzar el máximo. Se conservan el resto de los cambios y la preview de Propuestas.

Verificación: 7/7 casos de `tests/recorrido.test.mjs`; en navegador a 390×844 se comprobó que Ping-pong permanece en su posición mientras avanza el foco y que la entrada naranja y el retorno se conservan. `npm run verify` volvió a detenerse en Astro Check por falta de memoria; no se declara una ejecución completa exitosa posterior a la restauración.

#### Propuestas · diseño aprobado integrado

Franco aprobó escritorio y móvil: cinta aportada, 15 % más alta, títulos Oswald blanco y Permanent Marker petróleo brillante, y botones liquid glass con máscara blanca. Escritorio mantiene tarjetas 16:9, títulos abajo a la izquierda y botón a la derecha; móvil conserva foto cuadrada, títulos centrados y botón exterior animado. El título de la sección sale junto a la última tarjeta en ambos tamaños. En móvil, cada tarjeta espera fuera de pantalla hasta que la anterior se fija. Las descripciones siguen en el catálogo pero se ocultan en las tarjetas; la selección de fragmentos resaltados no altera los títulos editoriales. Fuentes locales y licencias incorporadas. WhatsApp mantiene su estado editorial. C-17 permanece abierto.

Verificación acotada: 11/11 pruebas de pila, incluido el nuevo cálculo de intervalos. En navegador se comprobó escritorio a 1440×900 y móvil a 390×844, fuentes locales, disposición, las cuatro tarjetas, botones exteriores, espera de cada tarjeta, ausencia de desborde y alternativa de movimiento reducido. No se ejecutó `npm run verify` completo por la presión de memoria documentada; permanece pendiente.

#### Propuestas · cierre visual y ajustes finales

Franco cerró visualmente Propuestas en escritorio y móvil. Tras la integración se redujeron las tarjetas de escritorio un 8 %, conservando 16:9; móvil mantiene su tamaño. También se eliminó el contorno de foco de las secciones que aparecía al volver desde rutas como la galería, conservando los indicadores de foco de controles. Se comprobó el foco de las ocho secciones sin contorno. Los cambios posteriores de tamaño no se verificaron a pedido de Franco. C-17 permanece abierto; los estados editoriales no cambian.

#### Pie · tipografía, pincelada y logo

Franco eligió Source Serif 4 900 para «Encuentros en la» y «montaña», y DM Sans 800 cursiva para «a tu manera» sobre una pincelada naranja de extremos variados y forma suavemente arqueada. Se integró el diseño de la preview y se amplió el logo un 50 %. En móvil se ajustó la posición vertical para evitar el recorte superior que presentaba la preview. El lema conserva su estado editorial y, si cambia o no está aprobado para publicación, se mantiene el texto alternativo sin fragmentarlo. Source Serif 4 se aloja localmente con su licencia. C-17 continúa abierto.

Verificación acotada: navegador en 1440×900, 390×844 y 320×568; fuente local, lema accesible, canales y encuadre móvil comprobados. Pasaron 16/16 pruebas de `parador.test.mjs` y `contenido.test.mjs`. No se ejecutó `npm run verify` completo por la presión de memoria documentada.

#### Pie · ajustes móviles y cierre visual

Franco redujo el bloque del lema móvil un 15 % y luego otro 10 %, y ajustó su posición hacia la izquierda y abajo. Redujo el logo móvil un 15 % respecto del tamaño anterior y lo bajó 10 px. Cerró visualmente el pie en móvil y escritorio; C-17 permanece abierto y el lema conserva su estado editorial. Comprobación acotada en navegador a 390×844: lema y logo dentro del pie y sin desborde horizontal. No se ejecutó `npm run verify` completo.

#### Fichas · molde de propuestas integrado

Franco eligió la portada invertida de escritorio y la composición móvil crema/grafito, y pidió aplicar el molde a las tres propuestas. Se integraron la portada, la franja sin pausa, las hojas de incluidos y opcionales, el último «Mucho más...», la máscara blanca del botón y la cabecera flotante compartida. Se retiraron las FAQ de las fichas y el botón duplicado tras las fotos. La bajada «Naturaleza · Deportes · Equipo» se registra como provisional; no se inventaron bajadas para otras fichas. Los opcionales de la hoja petróleo crecieron un 15 %; el contenido y los medios mantienen sus estados editoriales. El diseño se adapta a listas largas y duración/capacidad combinadas.

Verificación acotada: 24/24 pruebas de catálogo y propuestas, prueba de integración de desarrollo y pruebas aisladas de build público y de build con datos aprobados. En navegador se comprobaron las tres fichas, «Mucho más...», el acceso de WhatsApp pendiente, la navegación y el formato móvil. No se ejecutó `npm run verify` completo; C-17 sigue abierto.

#### Fichas · ajustes de contenido y composición

Franco pidió «Uso exclusivo del predio» en las tres propuestas, sin cambiar el estado editorial. En Cumpleaños dejó cinco opcionales —traslados, torta, decoración, gastronomía y DJ— más «Mucho más...», con ícono de torta; duración y capacidad se muestran separadas como «Consultar», ambas provisionales. Día de campo usa la etiqueta «Duración». En Team Building el destacado central ocupa dos líneas: «Actividades» y «Torneos deportivos». Se compactó la parte inferior de las hojas y se eliminó el contorno del foco programático del contenido principal, conservando el foco de los controles.

#### Uniones de secciones y proporción de Galería

Se eliminaron los márgenes exteriores entre Nosotros y Ubicación y entre Ubicación y Contacto; comprobados sin separación a 1440 y 390 px. En el muro de Galería se fijó explícitamente la proporción 16:9 para las imágenes animadas y la cuadrícula alternativa. La regla anterior definía el alto independientemente del ancho de columna, por lo que la proporción variaba con la ventana; en 1440 px se midió aproximadamente 2,24:1. Ahora el alto deriva del ancho. Se comprobaron las proporciones en 1440 y 390 px, la pausa/reanudación por toque, la selección de escritorio y la cuadrícula con movimiento reducido.

Franco pidió conservar los marcos **cuadrados y algo más anchos en móvil**, manteniendo 16:9 en escritorio. El plano móvil ocupa ahora el 132 % del ancho de pantalla; a 390 px los marcos miden 168×168 px y se mantienen tres columnas. La cuadrícula alternativa móvil también usa cuadrados.

#### Galería · giro del plano con el cursor

Franco detectó que el giro respondía hacia un lado pero no hacia el otro. Al seleccionar una foto, el controlador fijaba la transformación del plano mediante una matriz inline; al mover el cursor sobre las fotos siguientes, la nueva inclinación quedaba anulada por esa matriz. Ahora el plano vuelve a responder mientras se mueve el cursor, con una transición breve, y se fija cuando el cursor se detiene sobre una foto. La columna seleccionada sigue detenida y el plano permanece estable durante la selección en reposo.

Comprobación acotada en 1440×900: giro izquierda, centro, derecha y regreso, con la foto seleccionada y su columna estables al detener el cursor. En 390×844 se comprobó que un toque pausa y otro reanuda la foto. No se ejecutó `npm run verify` completo.

Franco descartó la estabilización del plano y pidió un giro más sutil, continuo y exclusivamente horizontal: izquierda y derecha modifican la inclinación hasta ±2° respecto de la posición base; el centro la restaura y el movimiento vertical no cambia el plano. Se conserva la transición suave y la pausa de la columna seleccionada. Se verificaron izquierda, centro, derecha, regreso y dos posiciones verticales en 1440×900, sin transformación inline de fijación.

#### Contacto · barrido desde Ubicación

Franco aprobó la preview inspirada en `outputs/transicion.mp4`: el fondo petróleo baja desde arriba hasta cubrir la vista, hace una pausa y después aparece el contenido original de Contacto. La transición se guía por el scroll y se invierte al subir. Se conservan el mapa y los estados de los canales. El ancla y la navegación hacia Contacto llevan al estado final; con movimiento reducido, sin JavaScript o si Contacto no cabe en pantalla, las secciones mantienen el flujo normal.

Verificación acotada: prueba del cálculo de fases y prueba de integración de la principal; navegador en 1440×900, 390×844 y 320×568 para el barrido y su reversión, incluido el acceso directo `/#consulta` y el flujo con movimiento reducido. No se ejecutó `npm run verify` completo; C-17 sigue abierto.

Después de comparar la variante que cerraba desde ambos extremos, Franco pidió conservar la secuencia integrada pero invertir su dirección: el barrido petróleo ahora sube desde el borde inferior. La pausa y la aparición posterior de Contacto conservan el mismo recorrido reversible.

#### Fondo general · crema liso

Franco pidió reemplazar todos los fondos de papel crema por el crema liso de la identidad, conservando los fondos propios de las secciones. Se retiró el shader compartido de las rutas y la textura de la cabecera; los papeles blancos de Nosotros usan una copia estática del render anterior para conservar su tratamiento. El papel naranja y los demás fondos independientes no se modificaron. En desarrollo se comprobó la principal, las tres fichas y la galería: fondo compartido sin shader ni canvas y color crema liso, con la textura naranja y los papeles de Nosotros conservados. No se ejecutó `npm run verify` completo.

#### Propuestas → Nosotros · bandas al scroll

Franco aprobó integrar el pasaje de tres bandas desde la preview: naranja, arena y petróleo de arriba hacia abajo. Al fijarse la última tarjeta, las bandas entran escalonadas desde la izquierda mientras la tarjeta permanece fija; una vez cubierta la vista, salen hacia la derecha y revelan Nosotros. El recorrido es reversible. El ancla directa a Nosotros apunta al estado revelado; sin movimiento, sin JavaScript o cuando falta la pila o Nosotros, se mantiene el flujo normal y se respetan los estados editoriales.

Verificación acotada: 12/12 pruebas de pila y cálculo de la transición; builds público y con datos aprobados verificados por separado. En navegador se revisaron el inicio sobre la última tarjeta, revelación, regreso, el acceso directo a Nosotros y movimiento reducido en escritorio y móvil. No se ejecutó `npm run verify` completo; C-17 sigue abierto.

#### Navegación · cortina entre secciones

Franco pidió recrear el efecto de [Curtains: Clip wipe](https://motion.dev/examples/react-curtains-clip-wipe) en arena al seleccionar otra sección desde la navbar. Una capa con borde curvo cubre la vista, el salto se realiza bajo la cobertura y la capa sale hacia la derecha; son 260 ms por fase. No se activa al elegir la sección actual ni con movimiento reducido. También se conserva la cortina al pasar de una ficha a la principal, y el foco se traslada al destino en la navegación dentro de la misma página. Se implementó con recursos nativos, sin dependencias.

Verificación acotada: navegación entre secciones y anclas de Nosotros/Contacto, sección actual sin cortina, menú móvil, movimiento reducido y paso desde ficha a principal. Pasaron 8/8 pruebas de navegación, cabecera y transiciones, y la prueba de integración de la principal. No se ejecutó `npm run verify` completo.

Franco pidió reducir a la mitad la velocidad de la cortina y cambiarla al naranja de la identidad `#A93B12`; cada fase pasa de 260 a 520 ms.

#### Punch y regla de llegada desde la navbar

Franco aprobó integrar Punch en Ubicación y Contacto. En Ubicación aparecen el título letra por letra y el traslado, seguidos por el conjunto del mapa; la aparición no se revierte al subir. En Contacto, tras el barrido petróleo, aparecen el título y las tarjetas sin el fade anterior; al regresar, el contenido baja junto al fondo y Punch se prepara nuevamente solo cuando Contacto sale por completo.

Franco estableció una regla para todas las secciones: al llegar por un acceso directo de la navbar, los elementos visibles en la pantalla de destino aparecen completos sin ejecutar animaciones de aparición, para priorizar la cortina; el resto de la página mantiene sus animaciones normales. La regla también cubre la navegación desde las fichas. Comprobación acotada: recorrido y retorno de Punch, llegada directa a Contacto desde la principal y desde una ficha sin inicio de Punch, Ubicación todavía pendiente fuera de la vista, navegación móvil y movimiento reducido. Astro Check sobre 83 archivos sin diagnósticos, 9/9 pruebas acotadas y prueba de integración de la principal. No se ejecutó `npm run verify` completo.

#### Ubicación · pin del título, retardo al 90 % y rearme - 14/12/2026

Franco aprobó el título «Cómo llegar» en mayúsculas, más grande y con un pin ilustrado a la izquierda, que entra junto con las letras en Punch. El pin es `public/ubicacion/pin-titulo.png` (161 × 227 px, con transparencia), se dimensiona con el contenedor y su grupo se centra en móvil. Comprobado sin desborde horizontal en 1440, 1920, 390 y 320 px.

La aparición Punch espera ahora a que el fondo naranja cubra el 90 % de la vista antes de iniciar (antes 75 %) y se rearma al volver hacia arriba: si Ubicación queda por completo fuera de la pantalla por debajo (al regresar a Propuestas con el scroll) o al llegar por la navbar a una sección anterior, se reinicia su estado para que vuelva a ejecutarse al bajar de nuevo. Si el destino es la sección actual o una posterior (Contacto, Preguntas, Galería), no se reinicia. Verificación en navegador a 1440 × 900: primer y segundo disparo con cobertura 0,902; subir a Propuestas deja el estado sin completar; bajar a Contacto lo conserva; el enlace activo no lo reinicia. No se ejecutó `npm run verify` completo.

#### Fotos nuevas del lote de diciembre - 14/12/2026

Franco entregó 29 fotos en `fotos/Nuevas/` en tres carpetas: Actividades, Instalaciones y Propuestas. Se revisaron en hojas de contacto y se generaron 30 derivados WebP de 1440 px en `src/assets/medios/` con prefijo `c17-`. La tanda queda como selección de revisión visible solo en desarrollo; la aprobación editorial sigue pendiente y el build público conserva sus fotos actuales.

- **Actividades.** Se incorporaron fotos para Cama elástica y Fútbol, que estaban pendientes, y se reemplazaron Pool y Tobogán acuático. Las fotos de Cama elástica y Fútbol se eligieron por ser las únicas disponibles del lote; la de Fútbol (`139-DSC_0562`) muestra a un chico con una pelota de vóley, así que Franco la dejó anotada para cambiar más adelante.
- **Instalaciones.** Se sumaron dos ítems al recorrido: Exterior (`602-DSC_0028`) y Parrillas (`75-DSC_0474`), que pasan de cuatro a seis. Se adaptaron las posiciones de las estampas 4 a 6 y se verificó en 1440 × 900 y 390 × 844: ambos ítems se revelan completos al final del recorrido, sin desborde horizontal; en móvil el último aparece al liberarse el recorrido, igual que el resto.
- **Galería.** Se agregaron diez fotos al final de la selección de desarrollo: tirolina, cueva, sandía, tobogán, vóley de arena, logo sobre tronco, pileta con deck, palestra del predio, estudiantes en el sendero y parrilla del quincho. La franja de la principal conserva sus siete fotos iniciales.
- **Fichas.** La franja de Día de campo entre compañeros (`primaria-padres`) sumó 16 fotos en el orden indicado por Franco, reutilizando dos derivados de Galería; Cumpleaños de adultos (`cumpleanos-adultos`) sumó la tirolina. Se agregaron los textos alternativos y los derivados al catálogo `medios.ts` y a la muestra de fichas de desarrollo, con los originales referenciados en `fotos/Nuevas/`.

Verificación acotada: 39/39 pruebas de datos y medios, y 5/5 pruebas de integración del sitio (desarrollo y builds público y aprobado, con la galería de revisión en 42 fotos). En navegador se comprobaron las 6 instalaciones, las actividades con foto nueva, la galería y las franjas de ambas fichas en 1440 × 900 y 390 × 844, sin imágenes rotas ni desborde horizontal. No se ejecutó `npm run verify` completo.

Ajustes posteriores pedidos por Franco:

- **Parrillas a la izquierda.** El recorte de la sección lo produce el parallax (zoom 1.38 y desplazamiento horizontal según la posición), por lo que el `object-position` no tenía efecto al coincidir la proporción de la foto con la del marco. Se agregó el campo opcional `encuadre: 'izquierda'` en `instalaciones-recorrido.ts`, expuesto como `data-encuadre` y aplicado en `recorrido-parador.ts` para anclar el borde izquierdo del recorte; así se ve el horno metálico y la mesa de la izquierda, a costa del extremo derecho (barril y banqueta). Se actualizó el texto alternativo a «Parrilla de ladrillo y horno del quincho». Comprobado en 1440 × 900.
- **Calidad de las fotos de Actividades.** El `sizes` declaraba 600 px en escritorio cuando el marco mide 790 px, y el mayor candidato era 1080 px. A 1440 px y densidad 1 el navegador servía la variante de 720 px (0,91×) y a densidad 2 la de 1080 px (0,68×), con pérdida visible de nitidez. Se corrigió `sizes` a 56vw en escritorio (54vw en el rango medio y 90vw en móvil) y se amplió `widths` a 360, 540, 720, 960, 1200 y 1440; los anchos mayores que el original se ignoran sin escalar. Ahora se sirve 960 px a densidad 1 y 1440 px (o el máximo del original, 1179 px en Palestra) a densidad 2. El problema era de resolución servida, no de los derivados. Verificado en navegador a 1440 px con densidad 1 y 2; la prueba de integración sigue en 5/5.
- **Transición de entrada de la portada de las fichas.** Franco pidió que los ítems de la portada aparezcan con el barrido de bloque de `Text Block Animation` de 21st.dev, dejando la foto y el sombreado de inmediato. Se implementó sin GSAP ni React: el título se anima por líneas y luego la bajada, la descripción, los destacados y el botón, con un retraso inicial de 140 ms y 90 ms entre pasos. Cada ítem usa `.portada-revelar`, un bloque `::after` que entra desde la izquierda y sale hacia la derecha, y el contenido permanece oculto hasta que el bloque lo cubre. El bloque es naranja `#ff8624` y crema `#faeacb` en el botón. Se desactiva por completo con `prefers-reduced-motion`. Cambios en `FichaPropuesta.astro` y `ficha-propuesta.css`; se adaptaron las dos expectativas de `tests/sitio.test.mjs` que leían los párrafos sin el `span` interno. Verificado en Team Building a 1440 × 900 y 390 × 844 (estado final y fotogramas intermedios), con movimiento reducido sin animaciones. `npm run verify` completo: 83 archivos Astro sin diagnósticos y 79/79 pruebas. Evidencia en `outputs/qa-portada-bloque-*.png`. Franco aprobó conservar esta versión todo naranja y descartó la variante con el color del texto por ítem; su preview, su hoja de estilos y la prop asociada fueron retirados.
