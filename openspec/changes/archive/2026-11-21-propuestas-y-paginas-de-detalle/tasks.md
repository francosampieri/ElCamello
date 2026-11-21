# Tasks

## 1. Lectura editorial y contrato de rutas

- [x] 1.1 Medir la línea de base de contenido, medios y navegación antes de modificar archivos existentes. Registrar resultados y seguir el ciclo TDD estricto para cada comportamiento posterior. Comprobar la línea de base con los tests existentes de los módulos afectados.
- [x] 1.2 Crear la lectura compartida del catálogo por ID para bloques y detalles. Verificar con pruebas los cuatro públicos, el ID desconocido, una modificación compartida entre lectores y la separación de incluidos, opcionales, condiciones y FAQs por propuesta.
- [x] 1.3 Proyectar confirmados y ejemplos identificados según el entorno, reutilizando estados e inventario existentes. Verificar con pruebas que un precio provisional o pendiente de aprobación comercial no se publica y que un medio ausente, no aprobado para ese contexto o sin derivado se omite sin inventar referencias.
- [x] 1.4 Derivar destinos públicos desde títulos y slugs confirmados y destinos locales desde IDs estables. Verificar con pruebas los casos de confirmación, pendientes, slug vacío o inválido, colisión, cambios de slug y ausencia de destino para «Armá tu propuesta».

## 2. Bloques y fichas recorribles

- [x] 2.1 Implementar el conjunto de cuatro bloques y el bloque final «Armá tu propuesta» como componentes aislados de `index.astro`. Verificar con pruebas de HTML orden, etiquetas comprensibles, ausencia de enlaces o imágenes rotas y correspondencia del destino de cada bloque.
- [x] 2.2 Implementar la plantilla semántica de detalle con los datos disponibles y la estructura compartida de C-05. Verificar con pruebas de HTML títulos, agrupación de secciones, contenido propio y enlace de regreso a un destino existente; comprobar casos con y sin foto o FAQ.
- [x] 2.3 Conectar el componente de WhatsApp de C-05 a cada ID y al ámbito personalizado. Verificar con fixtures el texto de cada ámbito confirmado, su codificación y la ausencia de enlaces o de una sustitución por otro mensaje cuando falte aprobación.
- [x] 2.4 Exponer la revisión solo en desarrollo, con cuatro entradas directas y un 404 para un ID desconocido. Verificar con el servidor local las cuatro rutas, acceso desde el conjunto, señalización de ejemplos y regreso. Documentar las URLs revisables para Franco y el punto de integración para C-11.
- [x] 2.5 Conectar la ruta estática a la misma plantilla y a los destinos elegibles, con una salida útil ante un destino ausente. Verificar un build y acceso directo a fichas mediante datos confirmados en un fixture aislado y comprobar el estado HTTP 404 para un slug desconocido. Verificar en el build del catálogo real la ausencia de rutas, textos, imágenes y consultas cuyo estado no permita publicación, además de 404 para la revisión local.

## 3. Verificación integral

- [x] 3.1 Integrar las pruebas de C-07 en los comandos existentes y ejecutar `npm run verify` y la validación estricta de OpenSpec. Registrar el entorno y qué rutas se verificaron con datos reales o de fixture.
- [x] 3.2 Recorrer listado y detalles en móvil y escritorio, con teclado y sin JavaScript. Registrar comprobaciones de lectura, foco, enlaces de regreso, ausencia de desplazamiento horizontal y lo que queda para la revisión editorial de C-10, la composición de C-11 y el acabado visual de C-12.
