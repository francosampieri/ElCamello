# Design

## Context

`src/data/parador.ts` ya registra localidad, relato de la familia, dirección pendiente, Instagram y las unidades del contacto comercial. `src/data/preguntas.ts` contiene cinco preguntas generales provisionales y una de empresas, identificada por su referencia. C-07 lee las preguntas por propuesta mediante `leerPropuesta`. C-05 distingue los ámbitos general, personalizado y por propuesta. C-04 documenta que faltan retratos identificados de la dueña y la familia.

El orden acordado de la principal ubica estos bloques después de Propuestas. La actual `index.astro` ofrece nombre, localidad y la consulta general de C-05 cuando esté confirmada. Las vistas internas se registran en `astro.config.mjs` solo en desarrollo. Hoy los cuatro slugs de C-07 siguen provisionales y las fichas del catálogo real se revisan en desarrollo. [Estructura acordada](../../../documentacion/estructura-web.md) · [Verificación de C-07](../archive/2026-11-21-propuestas-y-paginas-de-detalle/verification.md)

## Goals / Non-Goals

**Goals:** Proveer componentes Astro autónomos con datos rastreables y estados explícitos. Lograr una experiencia útil y verificable desde el HTML, incluidos los estados sin retratos, sin destino exacto y sin WhatsApp aprobado.

**Non-Goals:** Montaje de la principal, acabado visual integral, creación de una página comercial, formularios, feeds, rastreo, SDK cartográfico y cambios en las fichas de C-07.

## Decisions

### D-01 — Leer contenido editorial desde la fuente compartida

- Extender las unidades existentes de `identidad` y `contacto` cuando haga falta. Actualizar el borrador de `historia` con la relación entre el nombre y el cerro según la [estructura aprobada](../../../documentacion/estructura-web.md), y con la experiencia de la familia según el [relevamiento](../../../documentacion/fuentes/relevamiento-parador.md). Un ejemplo para revisión es «El nombre del parador está relacionado con el cerro El Camello. La familia que recibe a los grupos tiene más de 15 años de experiencia en complejos turísticos y recreativos». La redacción completa sigue provisional. Omitir la duración incompleta del antecedente de Potrerillos y cualquier fecha de apertura del predio.
- Mantener por separado dirección, indicaciones y enlace exacto, cada uno con estado, fuente y responsable cuando se conozcan. La localidad permanece en `identidad`. Reutilizar `paraLectura` para contenido editorial, `inventarioEditorial` para registrar lo que falta y `validarCatalogo` para las relaciones de medios. Usar lectura pública por defecto y habilitar la revisión solo en desarrollo siguiendo C-07.
- Referenciar derivados de fotos existentes por ID cuando la dueña confirme identidad y uso en Nosotros. Comprobar recurso resoluble, texto alternativo o tratamiento decorativo según contexto, encuadre y origen según C-04. En ausencia de esa aprobación, usar el bloque textual y dejar constancia del faltante. Un retrato de stock o una foto del predio no cubriría la identificación solicitada.
- Mostrar el perfil confirmado `https://www.instagram.com/parador_elcamello/` desde `contacto` con texto descriptivo. Ubicarlo en el cierre con `ConsultaWhatsApp` y el ámbito `general`. Usar la acción «Consultá por tu grupo» de C-05 y su mensaje correspondiente. El bloque personalizado «Armá tu propuesta» de C-07 queda al final de su propio conjunto. La futura integración usará una sola fuente para cada enlace y evitará duplicar en la principal la acción general provisoria de `index.astro`.

### D-02 — Abrir la ubicación validada mediante enlace directo

Franco aprobó el enlace directo «Cómo llegar» y proporcionó [la URL corta de Google Maps](https://maps.app.goo.gl/UcHsSwvudnN9VFFT9). La URL respondió HTTP 302 hacia la ficha «Parador el camello». Conservar la URL proporcionada en su propia unidad confirmada. La localidad permanece visible y la dirección y las indicaciones se incorporan cuando se confirme cada una. Para ser utilizable, la URL debe ser absoluta y HTTPS. El navegador o la aplicación de mapas se abrirán por acción del visitante; la página carga solo sus propios recursos.

| Opción | Consultar la ruta | Peso y privacidad | Mantenimiento |
|---|---|---|---|
| Enlace al acceso exacto | Abre mapa o itinerario en navegador o aplicación. La dirección queda disponible para copiar desde el sitio. | HTML liviano, sin conexión cartográfica desde la página antes de pulsar. | Validar una URL y revalidarla si cambia la entrada o el destino del enlace. |
| Mapa interactivo bajo demanda | Permite mirar el entorno en la web. Puede requerir otro toque para abrir el itinerario. | Evita carga inicial. Tras activarlo descarga el mapa y hace solicitudes al proveedor. | Requiere control de activación accesible, tratamiento de fallos y pruebas adicionales de compatibilidad. |
| Mapa interactivo automático | Da contexto visual inmediato cuando carga. La consulta de itinerario depende del proveedor y puede abrir otra aplicación. | Añade recursos a la visita y contacta al proveedor sin que el visitante pida el mapa. | Revisar compatibilidad del embed, cambios del proveedor y comportamiento con red lenta o bloqueos. |
| Imagen estática local | Ayuda a orientarse. Para calcular una ruta hace falta el enlace de todas maneras. | Añade el peso de una imagen. Si se sirve localmente, no requiere una conexión cartográfica desde la página. | Mantener imagen y texto alternativo al día y verificar permiso y atribución si procede de un mapa externo. |

La revisión muestra el enlace confirmado y registra por separado la dirección y las indicaciones pendientes. Las fixtures aisladas cubren el estado sin enlace y el rechazo de destinos inválidos o provisionales. La dueña o el responsable comercial verificará el acceso físico y el itinerario en móvil y escritorio dentro de PA-08 y C-10.

### D-03 — Preguntas generales con controles nativos de HTML

Una pregunta es general cuando no está vinculada a una propuesta. Leer juntas la pregunta y su respuesta editorial. Dejar los filtros de ficha que usa C-07. Revisar en particular exclusividad, tamaño de grupo y consulta de fecha, verano y pernocte. La posibilidad de dormir permanece como adicional sujeto a consulta, conforme a C-06 y C-07. Si se necesita aclarar servicios generales, usar información aprobada o registrar en PA-09 la falta de una respuesta. Evitar reproducir incluidos, extras y capacidades de cada ficha.

Usar `details` con `summary` visible para cada pregunta, inicialmente cerradas e independientes. Mantener un indicador de estado, objetivos táctiles cómodos, foco visible y activación con Enter o Espacio. Cada resumen identifica su pregunta y permite avanzar al resto del contenido con Tab. Una lista con todas las respuestas desplegadas facilitaría el escaneo y la búsqueda de texto, a costa de extender la sección en móvil. Los controles nativos permiten una lectura más corta y abren cada respuesta con un toque, sin un acordeón con scripts o coordinación de estados. Usar textos breves y encabezados coherentes con la jerarquía de la página.

### D-04 — Componentes integrables y vista local

Proponer `nosotros`, `ubicacion`, `preguntas-frecuentes` y `consulta` como IDs estables. `nosotros` coincide con el ejemplo de C-05 y `consulta` con su prototipo. Los otros dos se proponen porque el registro público actual solo tiene el destino Inicio. En la vista local usar esos fragmentos con `destinosHabilitados` y la ruta `/revision-informacion/`, libre en la configuración actual. Usar `BaseLayout` y el patrón existente de secciones identificadas por títulos. Montar en orden Nosotros, Ubicación y acceso, Preguntas frecuentes y cierre. Reutilizar un bloque de revisión legible para explicar qué falta, derivado del catálogo. Registrar la ruta solo en `astro:config:setup` para el comando `dev`; aplicar la protección de revisión de C-07 en el render. C-11 decidirá qué destinos del menú y pie habilitar y comprobará el salto también desde fichas.

## Risks / Trade-offs

- La ficha de Maps puede apuntar a otra entrada → verificar el punto y el acceso con la dueña o el responsable comercial antes del montaje público.
- Los campos pendientes pueden desincronizarse de la vista → generar estados desde las mismas unidades compartidas y ensayar estados confirmados con fixtures separadas.
- Los estilos pueden ocultar cómo se abre una respuesta → conservar un indicador de abierto/cerrado y verificar toque, teclado y foco sin scripts.
- Varias respuestas podrían dar condiciones distintas sobre pernocte o servicios → revisar la coherencia con C-06 y C-07 y corregir en la fuente tras la aprobación correspondiente.

## Migration Plan

C-08 entrega componentes y revisión local. C-10 aprueba relato, retratos, acceso, FAQs y contacto o deja asentado qué impide su publicación. C-11 compone los bloques en la principal y habilita anclas con destino real, luego de las aprobaciones requeridas. C-12 extiende la dirección visual y conserva la lectura y los controles básicos. Para retirar la vista local basta revertir su registro de desarrollo y su composición.

## Open Questions

- PA-07. La dueña debe identificar y autorizar los retratos destinados a Nosotros. Si hace falta material nuevo, Franco canaliza el pedido de C-04.
- PA-08. La dueña o el responsable comercial confirma la dirección, las indicaciones y el itinerario físico a partir del enlace que suministró Franco. También quedan pendientes la verificación del número de WhatsApp y la aprobación de su mensaje general.
- PA-09 y PA-10. Cerrar con la dueña la redacción del relato y las respuestas generales, incluidas las condiciones que se mencionen sobre servicios, temporada y pernocte. Registrar los textos aprobados en el catálogo.
