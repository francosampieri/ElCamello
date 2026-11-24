# Parador El Camello

Sitio estático en Astro y TypeScript para conocer el parador de Cacheuta y explorar sus propuestas para grupos.

## Abrir el sitio

```sh
npm ci
npm run dev
```

Abrí la raíz `/` en la dirección que indique Astro. Encontrás Presentación, El Parador, Propuestas, Nosotros, Ubicación, Preguntas frecuentes, Contacto y Galería. Las cuatro fichas se abren desde Propuestas y vuelven a ese bloque. «Ver todas las fotos» abre la galería a pantalla completa en `/galeria/`.

La principal, las fichas y la galería tienen la base visual implementada en C-15. La portada audiovisual espera las tomas horizontales y verticales.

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

Consultá la [guía visual](knowledge-base/11_identidad_visual.md), los [datos por confirmar](knowledge-base/10_preguntas_abiertas.md) y el [pedido de tomas para portada](documentacion/revision-medios/pedido-portada.md). El [registro de C-15](openspec/changes/archive/2026-11-24-diseno-frontend-por-secciones/registro.md) recoge lo implementado. [CHANGES.md](CHANGES.md) muestra la secuencia de revisión de contenido y diseño.
