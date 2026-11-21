# Verificación de C-07

21 de noviembre de 2026. Windows x64, Node `24.19.0`, npm `11.17.0`, Astro `7.4.13`, OpenSpec `1.13.2`, Playwright CLI `0.1.25` y Chrome for Testing `158.0.8127.36`.

## Comprobaciones

- La línea de base registró 31 pruebas verdes antes de modificar código. El sandbox regular rechazó TCP a `127.0.0.1` con `EACCES`. Las comprobaciones HTTP y de navegador se ejecutaron con permisos ampliados y servidores locales de puerto dinámico.
- `npm run verify` pasó el control de tipos, el build y 53 pruebas, incluidas las 22 de C-07. `openspec validate propuestas-y-paginas-de-detalle --strict --no-interactive` validó el change.
- Con el catálogo real, `/revision-propuestas/` y las fichas `empresas/`, `cumpleanos-adultos/`, `cumpleanos-infantiles/` y `primaria-padres/` respondieron HTTP 200 en desarrollo. Los enlaces del conjunto apuntaron a su ficha y cada regreso llevó al conjunto. Un ID desconocido respondió `404 Not Found` con la misma salida.
- Con el catálogo real, el build produjo `index.html` y `404.html`. Los slugs provisionales y las rutas internas respondieron 404 con regreso al inicio. Se comprobó la ausencia de textos de ejemplo, precios, fotos y enlaces a WhatsApp en la salida.
- En una copia efímera se aprobaron tres slugs, los cuatro mensajes específicos y el personalizado, una asociación de foto y una FAQ propia. Las páginas `/propuestas/jornada-equipo-prueba/`, `/propuestas/adultos-prueba/` y `/propuestas/infantil-prueba/` respondieron HTTP 200 y coincidieron con sus enlaces en el conjunto de prueba. Un slug inválido produjo un aviso y se omitió. Un slug desconocido y las rutas internas respondieron 404.
- El fixture conservó el derivado WebP aprobado y excluyó del propio build las fotos sin asociación o contexto aprobados, incluida una referencia sin archivo. La inspección del HTML verificó los cinco mensajes de prueba y el escape de caracteres. Los checks se limitaron a leer el HTML y sus URLs.

La copia de prueba utiliza un directorio propio bajo `node_modules/.cache` para evitar que el observador del servidor de desarrollo principal detecte cambios de configuración de la copia. Se elimina al cerrar sus servidores. El catálogo editorial del proyecto conservó sus estados originales.

### Comprobación en navegador

| Recorrido | Resultado |
|---|---|
| Chrome de escritorio a 1440 × 900 | Listado, cuatro entradas directas, regreso y pantalla 404. Ancho de contenido de 1440 px en las cinco vistas. |
| Teclado en escritorio, con y sin JavaScript | Tab enfocó «Saltar al contenido», Enter enfocó `main` y el primer enlace mostró un contorno sólido de 3 px. La ficha y su regreso se activaron con teclado. |
| Chrome táctil emulado a 393 × 852, sin JavaScript | Menú nativo, apertura de las cuatro fichas y regreso por toque. Enlaces de al menos 44 px de alto. Ancho de contenido de 393 px en las cinco vistas. |

Se inspeccionó la composición del conjunto en escritorio y una ficha en móvil emulado. Las pruebas en dispositivos físicos, Safari y redes representativas corresponden a C-13.

## Evidencia TDD

| Tarea | Prueba | Capa | Red | Green y triangulación |
|---|---|---|---|---|
| 1.1 | Suite existente | Unitaria y HTTP | Línea de base | 31 de 31 antes de editar producción. |
| 1.2 | `tests/propuestas.test.mjs` | Datos | Faltaba el título en la lectura por ID. | Cuatro públicos, edición compartida, ID desconocido y datos propios. Se reutilizó la proyección editorial también en C-06. |
| 1.3 | `tests/propuestas.test.mjs` | Datos | Faltaban la proyección de precios y la selección de fotos. | Ejemplos e inventario en revisión, precio confirmado aún sujeto a PA-06, foto elegible y casos sin archivo, asociación, contexto o alternativo. |
| 1.4 | `tests/propuestas.test.mjs` | Datos | Faltaban destinos por slug e ID. | Confirmación, slug vacío o inválido, colisión, cambio de slug y cuatro destinos internos. |
| 2.1 | `tests/propuestas-html.test.mjs` | HTML y HTTP | La vista de prueba respondía 200 sin el conjunto. | Orden, enlaces con nombre propio, bloque sin destino y derivado WebP con respuesta 200. |
| 2.2 | `tests/propuestas-html.test.mjs` | HTML y HTTP | Las dos fichas de prueba respondían 200 sin el título de la ficha. | Empresa con foto, FAQ y condiciones. Infantil con sus opcionales y las secciones disponibles. |
| 2.3 | `tests/propuestas-html.test.mjs` y `tests/propuestas.test.mjs` | HTML y datos | El HTML carecía de enlaces contextuales con los datos confirmados. | Cinco mensajes, codificación literal y mensaje de propuesta provisional sin reemplazo por el general. |
| 2.4 | `tests/propuestas-html.test.mjs` | HTTP | Fichas disponibles daban 404 y la ruta inválida usaba la pantalla genérica. Un control posterior detectó la frase HTTP `OK` con código 404. | Cuatro enlaces por ID en desarrollo, ejemplos y faltantes, 404 con regreso y frase HTTP `Not Found`. |
| 2.5 | `tests/propuestas-html.test.mjs` | Build y HTTP | Faltaba la ficha por slug confirmado. El control de archivos detectó WebP no referenciados emitidos por el import global. | Build real y fixture, 404 pública, avisos de slug inválido y salida sin fotos no autorizadas. |
| 3.1 | `npm run verify` y OpenSpec | Integración | Controles anteriores | 53 pruebas, tipos sin diagnósticos y delta válido. |
| 3.2 | Playwright CLI | Navegador | Comprobación visual posterior | Escritorio, toque emulado, navegación por teclado y sin JavaScript. |

Los grupos de escenarios HTML de 2.2, 2.4 y 2.5 quedaron escritos y fallaron en conjunto antes del primer verde de cada comportamiento. Las refactorizaciones de datos y de empaquetado se comprobaron con sus pruebas antes de la corrida integral.

## Traspaso

- C-10 revisa nombres, slugs, servicios, condiciones, política de precios, preguntas frecuentes, fotos, número y mensajes. Los datos ilustrativos del fixture tienen alcance de prueba.
- C-11 monta `ConjuntoPropuestas.astro` en la principal y conecta `/#propuestas`. Las fichas generadas vuelven a `/` hasta que ese ancla esté disponible en el recorrido público.
- C-12 trabaja composición, ritmo, jerarquía visual y movimiento con el contenido y medios validados.
- En desarrollo, reiniciar Astro al agregar un nuevo derivado WebP. Mantener `dist/404.html` como página de error con estado 404 al configurar el alojamiento en C-14.
