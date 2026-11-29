# C-16 · Revisión de contenido

**Cerrado y archivado el 29 de noviembre de 2026 en `feature/change_16`.** El change dejó los textos, las fotos y los datos acordados con Franco listos para revisar con la dueña.

La dueña confirma lo que se publicará. El contenido se trabajó sobre la [base visual de C-15](../2026-11-24-diseno-frontend-por-secciones/registro.md). La revisión final de diseño continúa en [C-17](../../../../CHANGES.md#secuencia-vigente).

## Orden de revisión

1. Presentación y lema compartido con el pie.
2. Actividades e instalaciones de El Parador.
3. Propuestas, una ficha por vez. Revisar nombres, descripción, incluidos, opcionales, datos, fotos y preguntas.
4. Nosotros, Ubicación, Preguntas frecuentes, Contacto y Galería. Consolidar la lista de material faltante y confirmaciones.

El catálogo registra 82 unidades para revisar al inicio del change, de las cuales 65 tienen un valor provisional y 17 siguen pendientes. El inventario incluye tanto textos como asociaciones a medios y datos comerciales. Las selecciones de muestra de C-15 se revisan en su contexto antes de promoverlas al catálogo.

## Primera parte: Presentación

El [relevamiento](../../../../documentacion/fuentes/relevamiento-parador.md) respalda la exclusividad del predio, el paisaje de Cacheuta, la variedad de actividades y la posibilidad de adaptar el encuentro. La presentación también alimenta el lema del pie.

### Texto elegido para revisar con la dueña

**Encuentros en la montaña. A tu manera**

- Predio exclusivo para tu grupo de 10 o más personas
- Planes llenos de actividades y naturaleza
- Armá tu encuentro a tu manera, nosotros lo hacemos posible

Franco eligió el lema y las tres frases. Se incorporaron al catálogo para la vista de desarrollo. La dueña revisará el texto y confirmará si 10 personas es el mínimo general aplicable al predio.

Se comprobó el texto en Presentación y el pie en Chromium, de 320 a 1440 px. Las 45 pruebas del proyecto verificaron también que la versión para revisión quede fuera del build público.

### Primeras propuestas de la revisión

#### Opción A · Paisaje y grupo

**La montaña para tu grupo**

El parador queda entero para ustedes, entre las montañas de Cacheuta.

Hay espacio para jugar al aire libre, compartir una comida y pasar el día juntos.

Armamos el encuentro según lo que tengan ganas de hacer.

Conserva el lema que ya se probó en el pie. La primera frase ubica el lugar y deja explícita la exclusividad.

#### Opción B · Exclusividad desde el título

**Un parador solo para ustedes**

En Cacheuta, el grupo tiene el predio entero para disfrutar la montaña a su ritmo.

Pueden jugar, comer juntos y elegir cómo pasar el día.

Nos cuentan qué tienen en mente y armamos el encuentro con ustedes.

Transmite la exclusividad desde el primer vistazo. Cambia el lema del pie y requiere revisar el corte del nuevo título en el espacio disponible.

La primera recomendación fue usar la opción A como base. Las iteraciones siguientes dieron lugar al lema y las frases elegidos por Franco.

## Segunda parte · El Parador

### Actividades · Selección de Franco

Franco eligió mostrar las diez actividades por separado. La selección reemplaza el recorrido de cuatro escenas de C-15 y la alternativa de cinco evaluada al comenzar C-16. En desarrollo se muestran los títulos y fotos en este orden. Los originales se mantienen en `../fotos/Fotos`, desde la raíz del repo.

| Actividad | Original seleccionado | Observación |
| --- | --- | --- |
| Caminata | `Actividades/Caminata/DSC_0555.jpg` | Foto del paso rocoso. El archivo aparece como `DSC_0555.jpg` en el directorio. |
| Palestra | `Actividades/Palestra/IMG_4807.PNG` | Archivo confirmado por Franco. El derivado recorta las bandas negras de la captura. |
| Pileta | `Instalaciones/Pileta/generada.png` | Imagen generada con IA entregada por Franco. |
| Tobogán de agua | `Actividades/Tobogan/generada1.png` | Imagen generada con IA entregada por Franco. |
| Cama elástica | Pendiente | La actividad tiene su lugar con «Foto pendiente». |
| Vóley | `Actividades/Voley/generada3.png` | Imagen generada con IA entregada por Franco. |
| Fútbol | Pendiente | La actividad tiene su lugar con «Foto pendiente». Confirmar disponibilidad antes de publicarla. |
| Pool | `Actividades/Pool/generada4.png` | Imagen generada con IA entregada por Franco. |
| Metegol | `Actividades/Metegol/_DSC0017.jpg` | Foto del juego al aire libre. |
| Ping-pong | `Actividades/Ping Pong/generated5.png` | Imagen generada con IA entregada por Franco. |

Los derivados WebP `c16-actividad-*` se importan desde `src/data/actividades-recorrido.ts`. Se mantiene el fundido y el foco gradual, con marco 16:9 y una lista de títulos que avanza junto a las fotos. La vista estática muestra la lista completa con su imagen o su estado. Las selecciones siguen disponibles localmente para revisión y confirmación con la dueña. Ver [inventario previo de actividades](../../../../documentacion/revision-medios/actividades.md) para candidatos adicionales.

Se verificó en Chromium el orden, la reversión, los títulos y el marco 16:9 de 320 a 1440 px, además de la grilla estática con movimiento reducido o sin JavaScript. Pasaron las 45 pruebas del sitio, incluida la separación del material de revisión en el build público.

### Instalaciones · Selección de Franco

El recorrido muestra cuatro fotos, en este orden. Las dos del Quincho van seguidas y llevan el mismo nombre. Los originales se conservan en `../fotos/Fotos/Instalaciones`, desde la raíz del repo.

| Escena | Original seleccionado |
| --- | --- |
| Quincho · Terraza | `Quincho/generated6.png` |
| Quincho · Mesas | `Quincho/generated7.png` |
| Habitaciones | `Dormitorios/generated8.jpg` |
| Living | `Living/generated9.jpg` |

Los dos últimos originales estaban en JPG. Los cuatro se optimizaron como WebP sin cambiar su proporción de origen. La tira ya los muestra en desarrollo con un punto focal por foto. Esta selección queda para la revisión con la dueña.

Se comprobó en Chromium el encuadre y la llegada hasta la última foto a 1440, 1024, 390 y 320 px. Las cuatro aparecen también en la vista estática con movimiento reducido o sin JavaScript.

Por pedido de Franco, las fotos se muestran completas en escritorio para revisar sus proporciones originales. El ancho y la altura disponibles determinan su escala dentro de la tira. Se conserva el encuadre de celular, con el punto focal de cada foto. Se comprobó la proporción de las cuatro imágenes entre 660 y 1440 px, el espacio de los rótulos y el encuadre móvil a 390 y 320 px.

#### Candidatos de la primera revisión

La tira inicial mostraba Quinchos, Living y Habitaciones. Se consideró sumar Parrillas antes de que Franco pasara la selección de cuatro fotos.

| Escena | Fotos candidatas | Criterio de selección |
| --- | --- | --- |
| Quinchos | Exterior actual o `Quincho/IMG_5221.HEIC` | El exterior muestra el lugar y su paisaje. La horizontal con gente comiendo muestra el espacio en uso. |
| Parrillas | `Quincho/IMG_9488.HEIC` | Se entiende el equipamiento en una sola foto. `Quincho/DSC_0476.jpg` muestra a alguien cocinando y puede acompañar una propuesta que describa ese servicio. |
| Living | `Living/IMG_8935.HEIC` o `Living/IMG_8936(1).HEIC` | La primera muestra la mesa y las ventanas. La segunda muestra el sofá y la sala. |
| Habitaciones | `Dormitorios/20250417_120914_Original.JPG` o `Dormitorios/IMG_8956.HEIC` | Comparar la toma más luminosa con la que muestra las cuchetas. El pernocte sigue a consulta. |

Cocina equipada es un candidato adicional cuando haya una toma que muestre el equipamiento. `Living/IMG_8937.HEIC` muestra mesas y banquetas. Baños y estacionamiento se pueden informar en los datos prácticos. Pileta y los juegos ya tienen sus escenas en Actividades. Los candidatos proceden de la carpeta `../fotos/Fotos/Instalaciones`, desde la raíz del repo. Ver [revisión de medios](../../../../documentacion/revision-medios/instalaciones.md).

## Tercera parte · Propuestas

La integración visual de «Armá tu propuesta» queda pendiente para la revisión de diseño.

### Empresas · Nombre y textos para revisar

Franco eligió **«Team Building en la montaña»**. La tarjeta de la principal y la ficha de detalle leen el mismo título del catálogo en desarrollo. La dueña todavía debe confirmarlo para la publicación.

**Bajada elegida para la tarjeta:** Jornadas al aire libre con actividades para competir sanamente y trabajar en equipo

La tarjeta de desarrollo ya lee esta bajada del catálogo. Franco pidió conservar por ahora la foto de vóley que se estaba usando en la principal. El acordeón usa una sola foto para ambos estados. Para una selección posterior, conviene partir de un original horizontal con aire alrededor del motivo principal. El panel cerrado muestra una franja vertical en escritorio y una horizontal en celular.

**Descripción elegida para la ficha**

Sacá a tu equipo de la rutina con un día lleno de actividades en la montaña.

Actividades y torneos deportivos que invitan a dejar los cargos a un lado, colaborar y competir por la victoria.

Cerramos la jornada con una entrega de premios.

**Qué incluye**

- Uso exclusivo de todo el predio
- Organización de torneos de fútbol y vóley
- Cierre con entrega de premios
- Duración de 10:00 a 20:00 horas
- Capacidad de 10 a 35 personas

**Qué podés sumar**

- Traslado
- Gastronomía
- DJ

La ficha reúne los datos prácticos en «Qué incluye». Los torneos de fútbol y vóley, el horario y la capacidad se revisarán con la dueña.

**Preguntas frecuentes elegidas para la ficha**

**¿Podemos organizar nuestras propias actividades?**

Sí. Pueden armar su propia jornada, combinar sus actividades con los torneos que organizamos o simplemente disfrutar del predio en exclusiva. Ustedes eligen cómo quieren pasar el día.

**¿Podemos conocer el parador antes de reservar?**

Sí. Podemos coordinar una visita para que recorran el predio y para planear en conjunto la jornada y las actividades que mejor se adapten a su equipo.

**Fotos elegidas para probar en la ficha**

- Portada panorámica. `Actividades/Voley/voley_horizontal.png`.
- Franja, en orden. `Actividades/Palestra/palestra_cuadrada.jpg`, `Actividades/Voley/voley_cuadrada.jpg` e `Instalaciones/Quincho/comida_cuadrada.jpg`.

Los archivos originales están en `../fotos/Fotos` y sus derivados WebP se registran en el catálogo. La franja de Empresas prueba marcos cuadrados y horizontales a una misma altura. La portada tiene una selección propia. Tras la aprobación editorial, registrar estos derivados en `src/data/fotos.ts` para el build público. Durante la prueba se cargan desde `src/data/fichas-propuestas-muestra.ts` en desarrollo.

### Cumpleaños de adultos · Título y foto de la tarjeta

Franco eligió **«Tu cumpleaños, a tu manera»**. La tarjeta de inicio y la página de detalle leen el título del catálogo.

La ficha usa `/cumpleanos` en desarrollo y como ruta de publicación tras la aprobación editorial. La sección Propuestas presenta las fichas de Empresas, Cumpleaños y Día de campo entre compañeros, seguidas de «Armá tu propuesta».

La tarjeta usa `../fotos/Fotos/Propuestas/Cumpleaños/cumpleaños.horizontal.jpg`. Su derivado es `src/assets/medios/c16-cumpleanos-adultos-tarjeta.webp`. La selección de la portada de detalle se revisa aparte.

**Bajada elegida por Franco para la tarjeta**

Festejá con tu gente, desde un día recreativo hasta un sunset en la montaña

**Descripción elegida por Franco para la ficha**

Festejá tu cumpleaños de una forma distinta. Vos elegís el plan y nosotros lo hacemos realidad.

Disfrutá con tu gente con el camping en exclusiva o con un sunset con vistas a la montaña

**Qué incluye**

- Uso exclusivo de todo el predio
- Cocina equipada y vajilla

**Duración y Capacidad**

Consultar según propuesta

**Qué podés sumar**

La lista usa «Torta de cumpleaños», seguida por «Gastronomía», y «Barra de bebidas». «Peloteros» y «Animación» cierran la lista.

**Única pregunta frecuente elegida para la ficha**

**¿Podemos llevar nuestra propia comida?**

Sí. Pueden traer su comida y usar la cocina equipada y las parrillas del parador. Si prefieren que nos encarguemos nosotros, ofrecemos gastronomía a medida para tu cumpleaños.

**Fotos de la franja, en orden**

1. Fotograma de la torta de `Propuestas/Cumpleaños/IMG_5638.MOV`, ya usado en la ficha.
2. `Propuestas/Cumpleaños/reunion_cuadrado.jpg`.
3. `Instalaciones/Paisaje/DSC_0080.jpg`, con el derivado `predio-atardecer.webp` que ya existe.
4. `Propuestas/Cumpleaños/mesas_cuadrado.jpg`.
5. `Propuestas/Cumpleaños/infantiles_cuadrado.jpg`, con un chico junto a la palestra.

La franja usa marcos cuadrados y horizontales de igual altura. La portada de prueba se carga por separado de las fotos de la franja.

### Día de campo entre compañeros · Textos y foto de portada

Franco eligió **«Día de campo entre compañeros»** para la propuesta que organizan las familias de primaria. La tarjeta y la ficha leen el nombre del catálogo.

**Bajada elegida para la tarjeta**

Un día para que los chicos jueguen y compartan actividades al aire libre

La tarjeta de la principal usa `../fotos/Fotos/Propuestas/Escolares/portada_escolar.png`, con el derivado `src/assets/medios/c16-primaria-portada-escolar.webp`. La portada del detalle usa `../fotos/Fotos/Propuestas/Escolares/IMG_4719.JPG`, con el derivado `src/assets/medios/c16-primaria-img-4719.webp`.

**Descripción elegida para la ficha**

Día en la naturaleza para que los chicos compartan fuera del aula.

Recreación a cargo de nuestros coordinadores, juegos y deportes para que pasen un día inolvidable.

**Qué incluye**

- Recreación con coordinadores
- Uso exclusivo de todo el predio
- Cocina equipada y vajilla

**Qué podés sumar**

- Traslados
- Gastronomía

**Capacidad**

Consultar

La ficha de revisión muestra una sola pregunta provisoria con «Faltante» como título y respuesta, hasta definir las preguntas de esta propuesta.

**Fotos de la franja, en orden**

1. Metegol, con el derivado `c15-parador-juegos.webp` que ya estaba en uso.
2. Charla de la coordinadora, con el derivado `c15-propuesta-primaria.webp` que ya estaba en uso.
3. `Propuestas/Escolares/tobogan_cuadrado.png`.
4. `Propuestas/Escolares/caminata_cuadrada.jpg`.
5. `Propuestas/Escolares/cueva_cuadrado.png`.

Metegol tiene marco horizontal. Las otras cuatro fotos usan marcos cuadrados de igual altura.

## Cuarta parte · Nosotros

Franco eligió el siguiente texto para la sección. Queda pendiente de aprobación de la dueña para publicar.

Parador El Camello es un complejo recreativo y turístico ubicado en Cacheuta, Mendoza, rodeado de montañas y naturaleza.

Somos una familia con más de 15 años de trayectoria en el rubro. Hoy seguimos trabajando con la misma pasión y dedicación.

Nos encanta recibir grupos, crear experiencias y hacer que cada visitante disfrute de un día especial y diferente.

## Quinta parte · Preguntas frecuentes de la principal

### Reservas

Franco eligió estas tres preguntas y respuestas para la revisión editorial.

**¿Cómo hago una reserva?**

Escribinos por WhatsApp y contanos qué encuentro querés organizar, cuántas personas serían y qué fechas tenés en mente. Con esos datos te asesoramos y coordinamos la reserva.

**¿Hay un mínimo o un máximo de personas para reservar?**

Sí. El mínimo es de 10 personas por grupo. La capacidad máxima depende del tipo de encuentro. Contanos tu idea y te asesoramos.

**¿Puedo organizar un evento distinto a los que aparecen en la web?**

Sí. En El Camello armamos encuentros a medida. ¡Contanos qué tenés en mente y nosotros lo hacemos posible!

### El Parador

Franco eligió «El Parador» como nombre de la categoría y aprobó estas cuatro preguntas y respuestas para la revisión editorial.

**¿Tenemos que compartir las instalaciones?**

Durante la reserva, todo el parador queda en exclusiva para tu grupo.

**¿Podemos quedarnos a dormir en el parador?**

Sí. El parador cuenta con camas para 16 personas. Si querés organizar un campamento, consultanos y vemos la posibilidad.

**¿Con qué equipamiento cuenta la cocina?**

La cocina está equipada con heladera, horno, horno pizzero, utensilios de cocina y vajilla. Además, el predio cuenta con dos parrillas.

**¿Cómo es la caminata?**

Es una caminata optativa hasta una cueva detrás del parador. El recorrido es llano, está pensado para todo público y dura aproximadamente una hora y media.

### Nosotros

Franco eligió estas dos preguntas para la categoría.

**¿De dónde viene el nombre El Camello?**

El nombre surge del Cerro El Camello, ubicado detrás del predio, un cerro característico de la zona y uno de los recorridos que se pueden realizar mediante trekking.

**¿Qué formación tiene el equipo del parador?**

En cada reserva contamos con personal capacitado para coordinar las actividades de forma segura. Entre nuestros coordinadores hay guardavidas y profesores de Educación Física.

## Sexta parte · Galería

Franco eligió «Rincones del parador, momentos únicos y vistas a la montaña» como subtítulo de la Galería de la principal.

La selección para revisar tiene 11 fotos horizontales y 21 verticales. La franja de la principal muestra siete de ellas.

`IMG_4719.JPG` está incluido para revisión. Para `IMG_4814` se usaron dos originales diferentes, la captura de dron horizontal una vez retirados los bordes negros y la foto vertical de escalada de la carpeta Familia. `IMG_4807.PNG` e `IMG_4794.PNG` también usan derivados sin los bordes negros de las capturas. `IMG_5631.JPG` es la foto vertical del Quincho. Las copias idénticas de `1c74deb8-d612-487e-9c98-1b1f0080ebe0` y la repetición de `754d4b69-b34a-4dab-91e9-9d1a0c4d675a` se muestran una vez cada una.

Los originales quedan en `../fotos/Fotos`. Se usan derivados WebP y puntos de encuadre registrados en `src/data/galeria-muestra.ts`. La selección queda disponible en desarrollo para la aprobación editorial.

Se probaron columnas con marcos alternados 3:4 y 4:3 y, luego, 1:1 y 4:3. Tras ver ambas variantes, Franco pidió recuperar el código original del muro, con marcos horizontales iguales en todas las columnas y las 32 fotos seleccionadas en un catálogo común.

## Verificación al cierre

`npm run verify` pasó las 45 pruebas y Astro informó cero diagnósticos. La comprobación incluye el enlace entre la principal y la galería, la carga de las 32 fotos en revisión y el build público con los estados de aprobación aplicados. El muro horizontal se revisó en Chromium a 320, 390, 850 y 1440 píxeles.

## Pendientes al cierre

- Confirmar con la dueña los textos, las fotos, las condiciones de las propuestas y las preguntas frecuentes antes de publicarlos. La ficha escolar conserva una pregunta marcada como faltante para revisión.
- Completar las fotos de cama elástica y fútbol, confirmar la disponibilidad de fútbol y gestionar el retrato real para Nosotros.
- Validar el destinatario y los mensajes de WhatsApp, el correo de Contacto y la dirección escrita e indicaciones de acceso. Ya se dispone del enlace a Maps.
- Retomar la integración visual de «Armá tu propuesta» en C-17 y la portada cuando estén disponibles las tomas horizontales y verticales.
