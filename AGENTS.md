# Parador El Camello — Instrucciones para agentes

## Proyecto

- Sitio estático en Astro, TypeScript estricto y CSS estándar. La principal vive en `src/pages/index.astro`. Las tres propuestas comparten una plantilla.
- Los textos y datos comerciales viven en `src/data/`. En desarrollo se pueden leer los borradores del catálogo. El build aplica sus estados de aprobación. El público objetivo es un dato editorial. Usar el título comercial como encabezado de cada propuesta.
- Mantener los enlaces vigentes de ubicación e Instagram. Para habilitar WhatsApp se requieren tanto el número como el mensaje del ámbito confirmado. Los precios siguen pendientes de decisión comercial.
- Incorporar React o una dependencia adicional solo con aprobación y una necesidad técnica concreta. Usar recursos gratuitos. Conservar originales y archivos de edición fuera de `web/`.

## Trabajo de diseño

1. Leer la [identidad visual](knowledge-base/11_identidad_visual.md) y usar [frontend-design](.agents/skills/frontend-design/SKILL.md). Trabajar con Franco por secciones, empezando con la aprobación de la tipografía y la escala.
2. En cada sección, comparar las opciones viables y explicar sus ventajas, costos y comportamiento en móvil y escritorio. Consultar las decisiones de composición, tipografía, fotos, controles y movimiento que cambien el resultado. Iterar con Franco y obtener su aprobación antes de extender el diseño a la siguiente sección.
3. Usar fotos reales y etiquetar los recortes provisionales en el registro de medios o en la devolución. Para un marco horizontal, ajustar el encuadre y el punto focal conservando el original. La portada queda pendiente del rodaje.
4. Revisar el resultado en el navegador en móvil y escritorio. El movimiento debe conservar lectura, foco y navegación con teclado, toque y movimiento reducido. Distinguir una decisión de aspecto de un ajuste técnico de implementación.
5. Registrar las decisiones aprobadas en la guía visual y los datos comerciales en el catálogo. Actualizar hechos comprobados sin una aprobación adicional. Consultar antes de retirar información ambigua o de valor histórico.
6. Al llegar a una sección mediante un acceso directo de la navbar, omitir siempre las animaciones de aparición de los elementos visibles en la pantalla de destino: la cortina de navegación tiene el protagonismo y el contenido aparece completo. Limitar esta excepción a esa vista; el resto de la página conserva sus animaciones y recorrido normales.

El diseño se trabaja directamente en el sitio local. [CHANGES.md](CHANGES.md) y OpenSpec conservan la planificación y el historial de la etapa anterior.

## Git y comprobaciones

- Revisar rama y estado antes de editar. Preservar trabajo ajeno y consultar si hay conflicto. No commitear, pushear ni mergear sin autorización explícita de Franco.
- Mantener código legible y verificable. Usar `npm run verify` para tipos, build y pruebas. Cuando cambie un comportamiento, verificar el recorrido normal del visitante. Informar cambios, límites y decisiones pendientes al cerrar.
- Redactar documentación en español. Mantener `AGENTS.md` y `CLAUDE.md` sincronizados.
