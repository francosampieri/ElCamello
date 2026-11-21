# Design

## Context

C-02 ya define `Propuesta`, sus IDs, estados editoriales y referencias. `preguntas.ts` permite asociar FAQs por ID y `medios.ts` cataloga derivados de C-04. C-05 provee `BaseLayout`, navegación y `ConsultaWhatsApp`. El catálogo actual trae títulos y slugs provisionales y los mensajes aún requieren revisión.

## Goals / Non-Goals

**Goals:** ofrecer componentes utilizables por C-11, compartir la plantilla entre revisión y rutas públicas y demostrar acceso directo desde móvil y escritorio, con incertidumbre editorial visible en desarrollo.

**Non-Goals:** componer la principal, aprobar textos o una dirección visual nueva, diseñar las animaciones definitivas, publicar el sitio o agregar dependencias. El acabado visual queda en C-12.

## Decisions

### Un catálogo y una plantilla para las cuatro fichas

Leer `propuestas.ts`, `preguntas.ts` y `medios.ts` por ID mediante una lectura derivada para el bloque y la ficha. Preservar estados y vínculos en la fuente. Resolver las FAQs por referencia a la propuesta, sin incorporar automáticamente las generales. Mostrar duración, capacidad y otras condiciones aplicables cuando su estado lo permita. Una imagen exige un recurso preparado, texto alternativo apropiado y asociación aprobada para esa propuesta en público. Una foto neutra existente solo sirve si su uso está identificado y su presentación evita atribuciones ficticias. De faltar una imagen, dejar disponible el contenido textual y mostrar el faltante en revisión.

Cuatro archivos con contenido independiente facilitarían personalizar cada composición desde el inicio, pero duplicarían estructura, accesibilidad y reglas editoriales. Una plantilla compartida conserva consistencia y permite que C-12 ajuste el formato o las variaciones por público sin copiar el catálogo. Organizar bloques y ficha con HTML semántico y CSS estándar porque el flujo consiste en leer y navegar por enlaces. Las experiencias de galería y movimiento podrán evaluarse sobre la base integrada.

### Rutas públicas por slug confirmado y muestra local por ID

Generar las rutas públicas bajo `/propuestas/<slug>/` al construir, a partir de registros con título confirmado y un slug confirmado que sea un segmento legible y único. Un slug confirmado inválido o en colisión debe advertirse en la validación, sin publicar el destino ambiguo. Los pendientes se omiten sin convertir el build normal en un error. La ausencia de destinos válidos se debe conservar como resultado verificable del build con los datos actuales.

Reutilizar el patrón de inyección de rutas de `astro.config.mjs` únicamente para desarrollo. Proponer `/revision-propuestas/` para ver los bloques y `/revision-propuestas/<id>/` para recorrer los cuatro detalles. Inyectar entradas derivadas de los IDs del catálogo para obtener URLs directas y un 404 para un ID desconocido. La revisión usa la plantilla y los componentes reales y señala ejemplos y campos sin dato. La validación de la salida pública seguirá excluyendo los nombres de rutas internas y sus valores provisionales.

Pedir los cuatro slugs comerciales ahora permitiría comprobar los enlaces definitivos en el build real y reduce trabajo editorial futuro, pero requiere aprobación de Franco y la dueña y acopla la revisión de los componentes a PA-04. Publicar los slugs de ejemplo permitiría visitar las URLs de inmediato, pero las haría visibles como destinos públicos antes de validarlas y obligaría a mantener compatibilidad si cambian. La revisión separada por ID permite avanzar con las cuatro propuestas y probar la generación pública en un fixture aislado con estados sintéticamente confirmados. Si hay confirmaciones reales durante el trabajo, se incorporan a la fuente existente. Reservar una decisión de incorporación comercial para C-10 si los datos siguen pendientes.

### CTA compartido y enlaces de regreso válidos

Usar `ConsultaWhatsApp.astro` y el ámbito `propuesta` con el ID de cada ficha. El último bloque utiliza `personalizado`. Pasar el modo de revisión para mostrar el texto como evidencia local. Esto mantiene las verificaciones de C-05 en un lugar. La alternativa de formar los enlaces dentro de cada componente simplificaría poco el código y duplicaría las validaciones de destino, mensaje y caracteres especiales.

La ficha pública usa `BaseLayout` y vuelve a `/` mientras C-11 no haya integrado el ancla de propuestas. En revisión, vuelve al conjunto local. La 404 conserva ese criterio de salida disponible y evita resolver un identificador desconocido en un detalle válido. Antes de usar una pantalla 404 propia, verificar si la base existente permite ofrecer el retorno al inicio con el estado HTTP apropiado.

## Risks / Trade-offs

- [Cuatro fichas demostrables con cero slugs aprobados] → Verificar cuatro detalles en desarrollo, ausencia de rutas provisionales en el build real y el caso aprobado en un fixture aislado.
- [Texto, precio, foto o CTA provisional expuesto] → Aplicar la lectura editorial en origen de la vista, omitir precios sin PA-06, validar asociación de medios y comprobar HTML y rutas de build.
- [C-11 integra enlaces a destinos todavía inexistentes] → Entregar el conjunto como módulo con destinos resueltos por entorno y registrar cuál ancla puede conectar C-11.
- [Variaciones de composición limitadas por la ficha compartida] → Mantener secciones opcionales y una estructura extensible. C-12 podrá ajustar expresión visual y jerarquía sin replicar el modelo.

## Open Questions

- PA-04 (nombres y slugs), PA-05 (condiciones), PA-06 (precios), PA-07 (medios), PA-08 (contacto) y FAQs propias requieren revisión editorial. Esas confirmaciones se reflejan en la fuente y podrán verificarse con datos reales antes de publicar.
