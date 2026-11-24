# C-15 · Diseño frontend por secciones

**Cerrado el 24 de noviembre de 2026.** C-15 dejó implementada la base visual de la principal, las cuatro fichas y la galería a pantalla completa. El trabajo se llevó con este registro y revisiones de previews en escritorio y celular.

## Qué quedó implementado

| Parte | Resultado al cierre | Dónde se mantiene |
| --- | --- | --- |
| Base del sitio | La principal y las fichas son el lugar de revisión. Las rutas de prototipos y revisión fueron retiradas. Se mantuvieron Astro, CSS estándar y el catálogo TypeScript. | `src/pages/index.astro`, `src/layouts/BaseLayout.astro`, `src/data/` |
| Identidad y Presentación | Paleta Aventura con crema, naranja tostado y petróleo. Bricolage Grotesque para titulares, DM Sans para lectura y presentación a dos columnas con realce por scroll. | `src/styles/global.css`, `public/fuentes/`, `Presentacion.astro` |
| El Parador | Actividades con un marco fijo, fundido de imagen completa y foco progresivo. Instalaciones con un recorrido horizontal ligado al scroll vertical. | `ElParador.astro`, `RecorridoParador.astro`, `src/scripts/recorrido-parador.ts` |
| Propuestas | Acordeón de tres paneles, acceso a cumpleaños infantiles y «Armá tu propuesta» al final. Las cuatro fichas comparten panorámica, incluidos con datos prácticos, opcionales, franja de fotos, preguntas propias y consulta. | `ConjuntoPropuestas.astro`, `AcordeonPropuestas.astro`, `FichaPropuesta.astro` |
| Nosotros, Ubicación, Preguntas y Contacto | Banda naranja con retrato, paisaje con degradado y acceso a Maps, preguntas por categorías con relleno vertical y tres canales de contacto reconocibles. | `Nosotros.astro`, `Ubicacion.astro`, `PreguntasFrecuentes.astro`, `CierreContacto.astro` |
| Navegación | Camello ilustrado con giro, gesto de la pata y caminata hacia la sección activa. Menú móvil por capas que refleja la posición del scroll. | `Navegacion.astro`, `src/scripts/navegacion.ts` |
| Galería y pie | Franja de fotos compartida entre inicio y fichas, galería inmersiva en `/galeria/` y pie «Valle al atardecer» sin grano superpuesto. | `FranjaFotos.astro`, `FranjaGaleria.astro`, `src/pages/galeria.astro`, `PiePaisaje.astro` |

Los componentes de la tabla viven en `src/components/`. La [guía visual](../../../../knowledge-base/11_identidad_visual.md) reúne las decisiones reutilizables. El [README](../../../../README.md) indica dónde abrir el sitio y editar contenido o medios.

## Verificación al cierre

`npm run verify` pasó las 45 pruebas y Astro informó cero diagnósticos. Las rondas en Chromium incluyeron escritorio y celular, con comprobaciones de scroll, toque o teclado, movimiento reducido y alternativas sin JavaScript según el componente. Se verificaron el recorrido entre la principal, las fichas y la galería, y las diferencias entre desarrollo y el build público. La validación con el material y el diseño definitivos queda para las próximas etapas.

## Trabajo que continúa

- **C-16 · Revisión de contenido.** Preparar una versión predefinitiva de textos, fotos y datos comerciales, identificar las fotos que falten y dejar un listado para que la dueña confirme. Incluye nombres, slugs, incluidos, extras, horarios, capacidades, preguntas, canales de contacto y mensajes de WhatsApp. El material provisional sigue identificado en el catálogo o en la selección de desarrollo.
- **C-17 · Revisión final de diseño.** Revisar las secciones como una experiencia completa. Ajustar animaciones, transiciones, continuidad entre bloques, fondos, encuadres y detalles en escritorio y celular. Retomar la portada audiovisual cuando estén disponibles las tomas horizontales y verticales definitivas.

El [índice de changes](../../../../CHANGES.md) mantiene el orden de estas etapas. A continuación queda el historial de las decisiones y pruebas de C-15.

## Tipografía

Las tres alternativas usan la paleta Aventura y una composición de El Parador con la foto real del predio al atardecer. El título, la bajada y la acción son iguales en las tres. La sección sirve para evaluar tipografía y escala.

- **Bricolage Grotesque 800 + DM Sans 400/700.** Titular expresivo y cálido con cuerpo más discreto. Los títulos anchos requieren revisar cortes de línea en móvil.
- **Barlow Condensed 800 + Source Sans 3 400/700.** Titular compacto de aspecto señalético y un cuerpo con buena apertura. Permite más texto por línea y pide moderar el peso para que la señalética no domine la página.
- **Chivo 850/400/700.** Una familia para titulares, cuerpo y controles. Da continuidad y puede simplificar las descargas en el sitio. La personalidad depende más de escala, composición y fotografía.

Franco eligió **Bricolage Grotesque + DM Sans**. El sitio usa Bricolage Grotesque 800 para titulares y DM Sans 400–700 para lectura, navegación y acciones. Los dos WOFF2 se sirven desde el sitio y sus licencias SIL OFL están en `public/fuentes/`. La escala, los cortes de línea y el interlineado se revisarán con el diseño de cada sección.

## El Parador

Se presentaron dos muestras interactivas con las mismas fotos reales del predio, la pileta y la montaña. Ambas usan la paleta Aventura y las tipografías elegidas.

- **Recorrido con scroll.** La imagen se mantiene en su lugar y cambia de escena a medida que el visitante baja. Marca el ritmo del recorrido y requiere probar cómo se integra con el scroll de la página, especialmente en móvil.
- **Galería por selección.** El visitante cambia la imagen y el texto al elegir una miniatura. Facilita explorar en cualquier orden y reserva espacio para los controles.

Se verificaron las dos muestras en Chromium a 320, 390 y 1024 px, con rueda, gesto táctil emulado, toques y teclado según la variante. La selección visual sigue abierta.

### Recorrido inspirado en Bellevoire

Franco prefirió avanzar con el recorrido por scroll y pidió tomar el movimiento de [Where Every Day is Designed for You](https://bellevoire.framer.website/). La sección queda fija durante el recorrido, todas las fotos usan un marco de igual tamaño y el foco pasa gradualmente de un título a otro. Las próximas vistas y pruebas deben cubrir escritorio y celular.

La iteración muestra cuatro escenas con material propio y recortes provisionales: pileta, palestra, vóley y quinchos. En escritorio la foto queda junto a los títulos. En celular queda arriba y los cuatro títulos siguen visibles. Al final, el desplazamiento vuelve a mostrar el resto de la página.

Tras revisar el primer preview, Franco pidió quitar las barras animadas y conservar el encendido gradual en el texto. La foto completa cambia con un fundido al cruzar a otra actividad y termina de aparecer aunque el visitante deje de desplazar. El fundido se acorta si está activado el movimiento reducido.

En la siguiente revisión, Franco pidió un fundido más lento y un cambio de color más notorio. Se reconstruyó el ritmo observado de Bellevoire a partir de muestras de opacidad tomadas al hacer scroll. El recorrido usa un fundido de 880 ms con salida gradual y texto inactivo en un tono más claro frente al naranja activo.

Se verificaron posición y dimensiones constantes, foco intermedio, contraste, muestras del fundido, reversión y salida a 1024 px en escritorio y 390 y 320 px en celular emulado. Franco aprobó el efecto.

### Actividades e instalaciones en una secuencia

Franco eligió mantener ambos bloques dentro de El Parador. Actividades usa el recorrido aprobado. Instalaciones toma como referencia el video de Horizontal Story. El título entra por la izquierda y se desplaza con una tira de fotos de tamaños y alturas diferentes. El scroll vertical desplaza la tira hacia la izquierda mientras el bloque está fijo. Después de la última foto, el desplazamiento vertical continúa hacia Propuestas. Con movimiento reducido, las instalaciones aparecen como fotos estáticas.

Franco dio por cerrado el diseño de El Parador por ahora. Se integraron los dos bloques en la principal de desarrollo con fotos, nombres y recortes provisionales. El build público muestra la lectura del catálogo y excluye los derivados de muestra. Se verificaron en la home el fundido, la reversión, el movimiento reducido y el retorno al scroll vertical hacia Propuestas en escritorio y celular.

## Propuestas

El bloque sigue al recorrido de El Parador y ofrece acceso a las fichas. Al final se conserva «Armá tu propuesta». Las primeras opciones consideradas fueron una grilla fotográfica y filas con foto y texto.

Franco prefirió explorar [Accordion Gallery](https://reactbits.dev/components/accordion-gallery). La muestra tiene tres paneles con nombres, fotos y descripciones provisionales. En escritorio se expanden en horizontal con mouse o teclado. En celular se apilan y se abren con un toque. El panel abierto incluye título, bajada y «Ver más» a la derecha. Cada enlace abre una ficha de muestra y permite regresar al panel.

Se verificaron apertura, navegación de las fichas, vuelta al panel activo y movimiento reducido a 1024, 680, 390 y 320 px en Chromium. Franco aprobó la composición y pidió integrarla en la página.

El acordeón se incorporó a la principal de desarrollo con enlaces a las fichas de empresas, cumpleaños de adultos y encuentros de primaria. Cumpleaños infantiles conserva un acceso debajo de los tres paneles y antes de «Armá tu propuesta». Se verificaron esas rutas en la home a 1024, 390 y 320 px, y el acceso a las fichas sin JavaScript. Las fotos y los textos de muestra quedan fuera del build público.

Franco eligió la apertura panorámica de la ficha mostrada con Cumpleaños de adultos. Se aplicó a las cuatro fichas y se compartió `FranjaFotos.astro` con la Galería de inicio para conservar la velocidad, la pausa y el efecto al pasar el mouse. Las preguntas propias aparecen inmediatamente debajo y se abren con toque o teclado. Los fotogramas de prueba para cumpleaños de adultos vienen de `IMG_5641.MOV` (apertura), `IMG_5638.MOV` (torta) e `IMG_5651.MP4` (luces). La selección definitiva y las preguntas nuevas quedan en revisión editorial.

Se revisaron las cuatro fichas en Chromium a 1440, 390 y 320 px. Se comprobó el hover y la pausa en la ficha de cumpleaños y en la principal, la apertura de preguntas con teclado y el recorrido manual de fotos con movimiento reducido.

Franco pidió reunir duración, horario y capacidad en «Qué incluye». Los datos quedaron debajo de los servicios incluidos en la misma columna, al lado de «Qué podés sumar».

## Nosotros

Se compararon dos fondos lisos de la paleta, petróleo y naranja quemado, con el mismo título, descripción y retrato provisorios. En escritorio el retrato de medio cuerpo queda a la derecha, alineado al borde inferior. En celular se ubica debajo del texto y muestra completo el encuadre dentro de la sección.

El retrato de muestra se generó con IA a partir de dos fotos que Franco identificó. El retrato definitivo será una foto nueva de la dueña. Se verificaron las variantes a 1024 × 790, 390 × 740 y 320 × 568 px. Franco eligió el naranja tostado. La banda se integró en la página principal y el retrato de muestra queda disponible solo en desarrollo.

## Ubicación

Franco eligió la panorámica con degradado frente a la composición con foto separada. Se integró «Cómo llegar» en la principal, con la localidad confirmada y el enlace existente a Google Maps. La foto provisional deriva de `Instalaciones/Paisaje/IMG_9293.HEIC`. El build público conserva la localidad y el enlace sobre fondo oscuro hasta que se confirme la foto definitiva. Siguen pendientes la dirección escrita y las indicaciones de acceso.

Se revisaron el encuadre, el foco y la navegación a Google Maps sin JavaScript en Chromium a 1024 × 800, 390 × 740 y 320 × 568 px.

## Preguntas frecuentes

Franco aprobó la muestra basada en [FAQ tabs de 21st.dev](https://21st.dev/community/components/s/faq?preview=%2F%40vaib215%2Fcomponents%2Ffaq-tabs) y pidió que el relleno sea vertical. La categoría nueva se llena desde abajo y la anterior se vacía desde arriba. El cambio de categoría presenta preguntas de salida y de entrada escalonadas, y la apertura y el cierre de respuestas giran el signo entre **+** y **×**.

La principal de desarrollo muestra «Reservas», «El parador» y «Nosotros» con preguntas provisionales. Se conservó la pregunta sobre tamaño del grupo en «Reservas». El build público muestra las preguntas generales confirmadas y omite las categorías vacías. Sin JavaScript, las preguntas aparecen agrupadas bajo sus respectivos títulos y cada respuesta se puede abrir.

Se verificó el relleno en ambos sentidos, la transición de las preguntas, el giro del signo y el uso con teclado o toque en Chromium a 1024 × 800, 390 × 740 y 320 × 568 px. Se probaron también movimiento reducido y apertura sin JavaScript.

## Contacto

Franco aprobó la banda petróleo inspirada en [Contact 3 de React Bits Pro](https://pro.reactbits.dev/docs/blocks/contact/contact-3) y pidió usar los símbolos reconocibles de WhatsApp, Gmail e Instagram. Se integraron las tres tarjetas en la principal, con WhatsApp destacado en crema y los iconos monocromáticos de [Simple Icons](https://github.com/simple-icons/simple-icons/tree/develop/icons).

En desarrollo se ven las tres tarjetas. Para el build público se muestran los canales con destino confirmado. Instagram ya tiene un enlace válido. Queda pendiente la dirección de Gmail y la confirmación del número y mensaje general de WhatsApp.

## Presentación

Se comparó un manifiesto centrado, con realce palabra a palabra, y una estructura de dos columnas, con realce por frases. Franco eligió la segunda con el titular naranja tostado a la izquierda. En celular, la composición queda en una columna alineada a la izquierda. El efecto sigue el desplazamiento de la página y se revierte al subir.

En desarrollo se muestra el titular y las tres frases de la muestra. El build público conserva el titular anterior y las fortalezas confirmadas hasta que se apruebe el nuevo texto.

## Cabecera y navegación

En escritorio se tomó [Anime Navbar](https://21st.dev/@jatin-yadav05/components/anime-navbar) como referencia para la cápsula y el personaje. Franco eligió el camello ilustrado y el gesto de la pata levantada. El personaje gira antes del gesto si el enlace está del otro lado. El cuerpo se mantiene sobre la sección seleccionada. Al activar otra, el camello camina y entra la píldora correspondiente. En celular se conservó el panel por capas con el botón de dos líneas, sin texto visible ni borde alrededor. El logo es el mismo en ambos tamaños.

La cabecera integrada sirve a la principal y las fichas. Las anclas dejan espacio bajo la cabecera fija durante el desplazamiento, incluido el recorrido de Actividades e Instalaciones. WhatsApp conserva el requisito de número y mensaje confirmados. En desarrollo aparece como muestra hasta que estén disponibles. El atlas WebP local contiene reposo, caminata y las dos poses de la pata levantada.

Franco aprobó que la selección siga el scroll en la principal. La navbar lee las secciones en el orden de la página, usa una banda bajo la cabecera para estabilizar la selección y actualiza el estado `aria-current`. El camello camina en 245 ms al cambiar de sección y espera una pausa breve en los saltos rápidos para ir al destino final. Se verificaron en Chromium el recorrido de las dos subsecciones de «El Parador», los saltos, las anclas, Atrás, el movimiento reducido y la selección en el menú móvil a 390 y 320 px.

## Galería

Franco pidió ubicar la galería antes del pie. La primera versión queda después de Contacto. El bloque de la principal usa una sola franja horizontal continua inspirada en [Image Auto Slider](https://21st.dev/@waleedkibhen/components/image-auto-slider). «Ver todas las fotos» abre `/galeria/` y «Volver al parador» devuelve al bloque de la principal.

La página de galería toma de [Drift Wall](https://reactbits.dev/components/drift-wall) la perspectiva, el desplazamiento vertical alternado de las columnas y la elevación de las fotos con mouse o toque. Conserva un conjunto acotado de celdas animadas y las reutiliza a medida que avanzan las columnas. El movimiento se puede pausar y la cuadrícula está disponible con o sin JavaScript. Con movimiento reducido se abre la cuadrícula de entrada.

La selección de desarrollo contiene 14 fotos reales, incluidas siete nuevas vistas del predio. El build utiliza las tres fotos de contexto que ya se muestran en El Parador. El diseño, los encuadres y la selección definitiva quedan para revisión con Franco antes de incorporarlos a la guía visual.

Se verificaron el enlace de ida y vuelta, la pausa, el levantamiento de fotos, el cambio a cuadrícula, el reciclado de celdas y la ausencia de desborde a 1280 × 920, 390 × 844 y 320 × 568 px en Chromium. También se comprobó el recorrido con movimiento reducido y sin JavaScript.

Franco aprobó la franja de la principal y pidió que en `/galeria/` el muro ocupe toda la superficie, sin márgenes ni relleno exterior. Se presentaron dos variantes en escritorio y celular. Cinemática muestra una perspectiva marcada con el título sobre las fotos. Mosaico reduce la inclinación, agranda las fotos y reúne los controles en una barra inferior.

Se aplicó la variante Cinemática elegida por Franco. En `/galeria/` el muro se extiende hasta los bordes de la pantalla y el enlace de regreso es el único control visible. La cuadrícula se usa como respaldo para movimiento reducido y sin JavaScript. La franja de la principal ahora se desplaza un 20 % más rápido y eleva la foto señalada con el mouse.

Se comprobó en Chromium a 1280 × 900, 390 × 844 y 320 × 568 px que la galería ocupa la pantalla sin desborde, que el ingreso y el regreso funcionan y que la velocidad de la franja es 1,2 veces la anterior. Se verificaron la elevación con mouse en la franja, la elevación con mouse y toque en el muro y la cuadrícula estática de respaldo.

Se agregó «Galería» después de «Contacto» en las dos versiones del menú. El acceso apunta a la sección `/#galeria`. En el panel móvil, al elegir el enlace, el foco llega a la sección al cerrar el menú.

## Pie de página

Franco eligió «Valle al atardecer» y pidió que el río del primer boceto se sustituyera por campo serrano. La ilustración conserva el perfil trazado a partir de `Instalaciones/Paisaje/IMG_9293.HEIC`. Se exportó el fondo aprobado como `src/assets/medios/valle-atardecer.webp`.

Se integró en el layout compartido la composición con el lema arriba y el logo abajo, alineados a la izquierda. El logo se amplió 1,3 veces en escritorio y celular. WhatsApp, correo e Instagram se muestran como iconos circulares abajo a la derecha. Presentación y el pie leen el mismo encabezado y Contacto y el pie comparten los destinos confirmados.

Se verificaron el factor 1,3, la alineación y la separación del lema respecto del sol y la cresta en Chromium a 320, 390, 768, 1024 y 1440 px. Se probaron el sitio de desarrollo y el build público. Pasaron las 45 pruebas de `npm run verify`.

Se corrigió la pérdida de nitidez causada por ampliar la exportación inicial de 1200 × 500 px. Se volvió a dibujar la misma ilustración a 3840 × 1600 px y Astro genera WebP de distintos tamaños con carga diferida. El navegador elige el archivo según el ancho y la densidad de píxeles, teniendo en cuenta cuánto se amplía el encuadre para cubrir la altura del pie en celular. Se comprobaron los archivos servidos en Chromium a 1920, 1440, 1366, 390 y 320 px, con densidades entre 1× y 3×.

Franco pidió quitar el grano que se veía como ruido en escritorio. Se eliminó la capa de motitas superpuesta a todo el paisaje al volver a exportarlo como `src/assets/medios/valle-atardecer-sin-grano.webp`. Se conservaron la composición, los colores y los detalles propios del campo.
