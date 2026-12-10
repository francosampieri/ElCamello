# Parador El Camello

Sitio estático en Astro y TypeScript para conocer el parador de Cacheuta y explorar sus propuestas para grupos.

## Abrir el sitio

```sh
npm ci
npm run dev
```

Abrí la raíz `/` en la dirección que indique Astro. Encontrás Presentación, El Parador, Propuestas, Nosotros, Ubicación, Contacto, Preguntas frecuentes y Galería. La navegación agrupa Ubicación bajo Nosotros y conserva un acceso directo a Contacto. Las tres fichas se abren desde Propuestas y vuelven a ese bloque. «Ver todas las fotos» abre la galería a pantalla completa en `/galeria/`.

La principal, las fichas y la galería tienen la base visual de C-15 y la revisión de contenido de C-16. **C-17 sigue en curso**. Franco dio por cerrada la revisión visual de **Propuestas, Nosotros, Ubicación, Preguntas frecuentes, Galería y pie** en móvil y escritorio. Ubicación usa papel naranja, mapa navegable con marco crema y filo petróleo, dirección sobre cinta petróleo montada en el marco en escritorio y ómnibus naranja sobre círculo crema. Los textos y medios provisionales conservan sus pendientes editoriales; el párrafo de traslado se ve en desarrollo y espera confirmación comercial para publicarse. La portada audiovisual espera las tomas horizontales y verticales.

## Continuar el desarrollo

Se puede abrir el agente desde la carpeta contenedora `ElCamello/` para consultar también los materiales. Este repositorio está en `ElCamello/web/`: ejecutar Git, npm y Astro desde `web/`, sin inicializar otro repositorio en la carpeta contenedora.

Antes de trabajar, leer [AGENTS.md](AGENTS.md), la [identidad visual](knowledge-base/11_identidad_visual.md), la secuencia vigente de [CHANGES.md](CHANGES.md) y las últimas entradas del [registro de C-17](openspec/changes/revision-final-de-diseno/registro.md). Continuar en `feature/change_17` comprobando primero el estado real de Git. El cambio permanece abierto; este punto de control no implica archivarlo ni mergearlo.

El flujo vigente es diseño interactivo por secciones, con opciones y sus tradeoffs, previews en móvil y escritorio y aprobación de Franco antes de aplicar una dirección visual. Usar la skill [frontend-design](.agents/skills/frontend-design/SKILL.md). El historial de OpenSpec se conserva como referencia, sin reiniciar su metodología para cada ajuste visual.

El último ajuste aprobado de Nosotros incluye fondo de pórtico con iluminación, retrato y tres papeles blancos con bordes ligeramente irregulares. Las rutas anteriores de prueba ya fueron retiradas. Los originales están en `../fotos/Fotos`, las capturas en `../outputs` y las herramientas temporales en `../tmp`; estas carpetas no viajan con el repositorio. Al cambiar de agente, comprobar sus conexiones MCP y herramientas de navegador; la configuración de otra aplicación no se presume disponible.

OpenCode tiene Chrome DevTools MCP configurado en `opencode.json`; para iniciar desde `ElCamello/` existe además `../opencode.json`, local fuera de Git y con la ruta de comando adaptada. Conservar el runtime y el navegador externos. La [guía de MCP](documentacion/herramientas/configuracion-mcp.md) detalla conexión, capturas y activación tras reiniciar OpenCode. Playwright sigue disponible mediante la CLI y scripts Node; el servidor Playwright MCP no fue incorporado.

## Dónde editar

| Qué | Dónde |
| --- | --- |
| Orden de la principal | [src/pages/index.astro](src/pages/index.astro) |
| Bloques, navegación y plantilla de fichas | [src/components](src/components/) y [src/layouts/BaseLayout.astro](src/layouts/BaseLayout.astro) |
| Scroll, navegación, preguntas y muro de fotos | [src/scripts](src/scripts/) |
| Textos, propuestas, contacto y estados de aprobación | [src/data](src/data/) |
| Paleta y reglas globales | [src/styles/global.css](src/styles/global.css) |
| Derivados web y sus importaciones | [src/assets/medios](src/assets/medios/) y [src/data/fotos.ts](src/data/fotos.ts) |

En desarrollo se ven los textos provisionales y las fichas usan su ID estable. El build público omite datos provisionales y solo genera fichas con título y slug aprobados. El nombre comercial y el público objetivo se editan en campos distintos. WhatsApp requiere número y mensaje aprobados. La decisión sobre precios sigue abierta.

Los originales están en `../fotos/Fotos`. Los derivados web se guardan en `src/assets/medios/`. Algunas secciones cargan selecciones de muestra solo en desarrollo. Para preparar una toma vertical para un marco horizontal, ajustá el recorte y verificá el punto focal.

## Verificar

| Comando | Uso |
| --- | --- |
| `npm run build` | Generar el sitio estático en `dist/`. |
| `npm run preview` | Abrir el último build local. |
| `npm test` | Ejecutar las pruebas del catálogo, del recorrido local y del build. |
| `npm run verify` | Revisar tipos y ejecutar las pruebas. |

Consultá la [guía visual](knowledge-base/11_identidad_visual.md), los [datos por confirmar](knowledge-base/10_preguntas_abiertas.md) y el [pedido de tomas para portada](documentacion/revision-medios/pedido-portada.md). El [registro de C-17](openspec/changes/revision-final-de-diseno/registro.md) recoge los ajustes actuales y el [registro de C-15](openspec/changes/archive/2026-11-24-diseno-frontend-por-secciones/registro.md) conserva la implementación inicial. [CHANGES.md](CHANGES.md) muestra la secuencia de revisión de contenido y diseño.
