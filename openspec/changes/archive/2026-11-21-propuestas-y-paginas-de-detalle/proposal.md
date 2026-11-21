# Proposal

## Why

El catálogo de C-02 reúne las cuatro propuestas y sus pendientes editoriales, pero todavía no tiene una presentación que los visitantes puedan recorrer. C-07 prepara los bloques de la principal y entradas directas de detalle para que cada público reconozca su ocasión, entienda qué incluye y llegue a una consulta con el contexto adecuado.

## What Changes

- Preparar cuatro bloques reutilizables con imagen cuando esté disponible, título, resumen y acceso al detalle, distinguiendo empresas, cumpleaños de adultos, cumpleaños infantiles y encuentros de primaria organizados por padres.
- Crear una plantilla de detalle que sirva para las cuatro propuestas y permita entrar directamente sin recorrer la principal. Mostrar la descripción, incluidos, opcionales, condiciones, fotos y preguntas frecuentes de la propuesta a partir del catálogo TypeScript.
- Mantener «Armá tu propuesta» como último bloque de contacto, sin agregarle página. Cada detalle usa la consulta contextual de C-05 según su identificador interno.
- Permitir revisar las cuatro fichas en desarrollo con ejemplos trazables. La salida estática genera solamente las rutas cuyos slugs estén validados y cuyo título esté confirmado, omite datos sin aprobación y responde 404 ante destinos inexistentes.

## Capabilities

### New Capabilities

- `presentacion-de-propuestas`: bloques reutilizables, páginas de detalle y su revisión antes de la publicación.

### Modified Capabilities

Ninguna. Se reutilizan los contratos de contenido compartido, medios, navegación y WhatsApp.

## Impact

- Alcance MEDIO. C-04 aporta el flujo de medios preparados y C-05, la estructura de página y las consultas contextuales.
- Cambios previstos en componentes Astro, rutas estáticas, vistas de revisión y una lectura editorial derivada de los módulos TypeScript existentes. Se conserva la composición de la principal para C-11 y su acabado visual, y el de los detalles, para C-12.
- C-10 reúne las aprobaciones que sigan pendientes, entre ellas nombres, slugs, condiciones comerciales, medios y mensajes. C-07 admite incorporarlas en la fuente si se reciben y valida con muestras internas el comportamiento que todavía no pueda observarse con datos aprobados.
- Se usa el stack existente y se conserva el alcance de consulta directa por WhatsApp.
