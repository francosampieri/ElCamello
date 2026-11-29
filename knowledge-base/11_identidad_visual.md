# Identidad visual web

Franco eligió **Aventura**, una dirección cálida, joven y recreativa que sale de la montaña y del disfrute en grupo. El lugar y la actividad tienen que reconocerse en las fotos reales.

## Paleta acordada

| Uso | Color |
| --- | --- |
| Fondo y espacios de lectura | Crema `#FAEACB` |
| Energía y acentos | Naranja quemado `#A93B12` |
| Acciones y puntos de interacción | Petróleo `#00666A` |
| Texto y contraste | Tinta `#252716` y blanco `#FFFFFF` |

La proporción 60–30–10 es orientativa. Ajustarla al contenido y al color de las fotos. Comprobar el contraste sobre las fotos reales en móvil y escritorio.

## Tipografía acordada

- **Bricolage Grotesque 800** para titulares.
- **DM Sans 400–700** para cuerpo, navegación y controles.

Las fuentes están en [`public/fuentes`](../public/fuentes/) en WOFF2 con sus licencias SIL OFL. La escala, el interlineado y los cortes por ancho se revisan con el contenido definitivo. Ver el [registro de C-15](../openspec/changes/archive/2026-11-24-diseno-frontend-por-secciones/registro.md#tipografía).

## Decisiones pendientes

- **Composición y controles.** Definir tamaños de imagen, tratamiento de botones, enlaces y menú, y jerarquía de texto cuando se revise cada sección.
- **Fotografía.** Usar las tomas reales disponibles. Enmarcar una toma vertical en horizontal mediante un recorte provisional con el punto focal controlado. Preparar una copia derivada si conviene. Los originales se conservan. La portada se trabaja cuando llegue su material.
- **Movimiento.** Mostrar cada efecto en el navegador y comprobar lectura, toque, teclado y movimiento reducido. Elegir el ritmo a partir de la interacción que esté resolviendo.

## Presentación

La presentación usa solo texto sobre crema. En escritorio, el titular naranja tostado va a la izquierda y el relato a la derecha. En celular, el titular queda arriba y ambos bloques se alinean a la izquierda. Las frases ganan contraste de forma gradual al avanzar en el scroll normal. Todo el texto queda legible desde el inicio y se muestra con contraste pleno con movimiento reducido o sin JavaScript.

## El Parador

El recorrido de Actividades mantiene el marco 16:9 fijo y combina el fundido de foto completa con el encendido gradual del título. En escritorio los títulos quedan al lado de la foto. En celular quedan debajo. La lista se desplaza con el recorrido para mostrar la actividad activa dentro de las diez escenas de revisión. Con movimiento reducido o sin JavaScript aparecen las figuras y sus títulos en una grilla. Instalaciones usa una tira horizontal que se mueve con el scroll vertical, empezando por el título. En escritorio, las fotos conservan sus proporciones originales. En celular, se ajusta el recorte con un punto focal para cada foto. Al terminar la tira se vuelve al flujo de la principal.

## Propuestas

El acordeón aprobado muestra tres paneles fotográficos. En escritorio se ensanchan con mouse o teclado. En celular se apilan y se abren con un toque. El panel activo muestra título, descripción breve y «Ver más» a la derecha. «Armá tu propuesta» queda al final del bloque. La selección definitiva, los nombres y las fotos se definirán aparte.

Las tres fichas comparten una apertura panorámica con título crema y consulta por WhatsApp. El degradado parte de la izquierda en escritorio y de abajo en celular. «Qué incluye» reúne los servicios incluidos, la duración y la capacidad. Después de «Qué incluye» y «Qué podés sumar» aparece la franja de fotos, con el mismo desplazamiento y elevación al pasar el mouse que la Galería de inicio. Las preguntas de la propuesta van inmediatamente debajo. Las fotos y preguntas provisionales se ven en desarrollo.

## Nosotros

La sección usa una banda naranja tostado `#A93B12` con texto crema. El retrato de medio cuerpo se apoya en el borde inferior, a la derecha del texto en escritorio y debajo en celular. En 320 × 568 px deben entrar juntos el título, la descripción y el retrato completo. El retrato generado se usa en desarrollo hasta contar con la foto real.

## Ubicación

«Cómo llegar» usa una foto panorámica con texto crema y una acción en petróleo para abrir Google Maps. En escritorio, el degradado oscurece la izquierda para alojar el texto. En celular, el degradado oscurece la parte inferior y deja visible el paisaje encima. El botón queda a la vista en ambos tamaños.

## Preguntas frecuentes

El título va centrado sobre las categorías. Al seleccionar una, el relleno petróleo sube desde la base. En la anterior, el color se retira desde arriba. Las preguntas salientes se desvanecen y las nuevas entran escalonadas. Al abrir una respuesta, el signo **+** gira hasta quedar como **×**. Hay una respuesta abierta a la vez por categoría. En celular, las tres categorías de muestra caben en una fila hasta 320 px. Con movimiento reducido, los estados cambian de inmediato.

## Contacto

La banda petróleo reúne WhatsApp, Gmail e Instagram, en ese orden. En escritorio, las tarjetas van en fila y los iconos se centran sobre los nombres. En celular se apilan, con el icono a la izquierda. WhatsApp se distingue con fondo crema. Los tres iconos de marca se muestran en una sola tinta dentro de medallones circulares.

## Franja de galería

La sección aprobada se ubica después de Contacto y antes del pie. Sobre fondo crema, el título naranja tostado y una bajada breve introducen una sola franja de fotos a todo el ancho, con desplazamiento horizontal continuo al 120 % de la velocidad inicial. En escritorio, la foto señalada se eleva y proyecta una sombra. Debajo se muestran «Ver todas las fotos», que abre `/galeria/`, y el control de pausa. Con movimiento reducido, la franja se recorre manualmente. La selección y los encuadres definitivos se revisarán más adelante.

## Galería a pantalla completa

La variante Cinemática ocupa la pantalla de borde a borde. El muro inclinado avanza automáticamente y las fotos se elevan con mouse o toque. El título crema se superpone abajo a la izquierda y «Volver al parador» aparece arriba, también sobre las fotos. Es el único control visible. Con movimiento reducido o sin JavaScript, las fotos se muestran como una cuadrícula estática.

El muro usa marcos horizontales del mismo tamaño. Las columnas se desplazan en vertical y recorren un catálogo común. Hay cinco columnas en escritorio, cuatro en anchos intermedios y tres en celular.

## Cabecera y navegación

La cabecera compartida muestra el logo como acceso al inicio. En escritorio usa una barra crema flotante, «Preguntas» como etiqueta corta y WhatsApp en petróleo a la derecha cuando el canal está disponible. El camello ilustrado gira hacia el enlace apuntado y levanta una pata en el lugar. Al elegir una sección, aparece la píldora activa y el camello camina hasta ella. En celular, dos líneas abren un panel de ancho completo, con una capa naranja tostado seguida por una crema y enlaces que entran de a uno. El botón se convierte en una cruz al abrir.

En la principal, la selección acompaña el scroll al cruzar una guía debajo de la cabecera. Actividades e Instalaciones comparten «El Parador». En escritorio el camello camina brevemente hacia el enlace activo y agrupa los saltos rápidos en un solo viaje. El panel móvil abre con la sección actual marcada. Con movimiento reducido, el cambio es inmediato.

«Galería» es el último enlace en escritorio y celular. Lleva a la franja de la principal, desde donde se abre el muro a pantalla completa.

## Pie de página

El pie compartido «Valle al atardecer» usa un campo serrano y el perfil de la panorámica `IMG_9293.HEIC`, de la carpeta Paisaje. El paisaje se muestra sin grano superpuesto. El lema de Presentación ocupa el cielo y comparte el margen izquierdo con el logo, ubicado abajo y ampliado un 30 % respecto de la vista aprobada. Los iconos redondos de WhatsApp, correo e Instagram van abajo a la derecha, con nombres accesibles. El pie reutiliza las condiciones de publicación de Contacto.

## Revisar una sección

Usar [frontend-design](../.agents/skills/frontend-design/SKILL.md). Comparar pocas opciones con el mismo contenido real. Explicar qué gana cada una en la composición y la interacción. Revisar en celular y escritorio, ajustar según el feedback y anotar lo aprobado aquí antes de avanzar a otra sección.

Cada preview debe mostrar cómo se ve y funciona la sección en escritorio y en celular. Probar los recorridos con rueda o teclado en escritorio y con gestos táctiles en celular o su emulación. Al reportar una prueba, indicar los tamaños revisados.

Para instalaciones y actividades, revisar [Bellevoire](https://bellevoire.framer.website/), [CMS Fan Carousel](https://www.framer.com/marketplace/components/cms-fan-carousel/) y [Accordion Gallery](https://reactbits.dev/components/accordion-gallery). Para ubicación del menú y entrada escalonada, usar [Staggered Menu](https://reactbits.dev/components/staggered-menu) como referencia. La portada espera las tomas propias. Con el material se revisará el video de fondo sin música inspirado en [Casa Angelina](https://www.casangelina.com/).
