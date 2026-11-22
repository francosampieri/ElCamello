# Verificación de C-08

Verificación final del 22/11/2026.

`npm run verify` sobre la línea base de `feature/change_8` pasó con 53 pruebas, build estático y Astro Check sin diagnósticos. Windows restringió las conexiones HTTP por loopback en el primer intento. La misma comprobación pasó con ejecución ampliada.

La ejecución ampliada final de `npm run verify` pasó con 70 pruebas, 17 de C-08 y 53 preexistentes. Astro Check revisó 55 archivos sin diagnósticos y el build generó la principal y la página 404. Preview respondió 404 en `/revision-informacion/`. El build de la fixture emitió el retrato aprobado y excluyó el retrato pendiente. Un intento concurrente durante QA superó el plazo de inicio de los servidores locales. La suite final ejecutó los archivos de C-08 en secuencia y completó las comprobaciones HTTP. Pasó `openspec validate nosotros-e-informacion-practica --strict`.

Franco aprobó D-02 y compartió [la URL de Maps](https://maps.app.goo.gl/UcHsSwvudnN9VFFT9). El enlace respondió HTTP 302 hacia la ficha «Parador el camello». PA-08 conserva la dirección y las indicaciones pendientes, así como la comprobación física de la entrada y el itinerario.

## Evidencia del ciclo TDD

| Tarea | Pruebas | Capa | Base | RED | GREEN | TRIANGULATE | REFACTOR |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2.1 | `tests/informacion-html.test.mjs`, `tests/informacion.test.mjs` | HTTP, catálogo, build | 53/53 | HTTP 200 sin relato aprobado. La validación tampoco señalaba un ID de retrato inexistente. | El relato y el retrato aparecen, el derivado responde 200 y el catálogo señala la referencia rota. | Relato provisional, selección o contexto sin aprobar y derivado inexistente. La composición se omite en público si queda vacía. | Se amplió la selección de derivados de C-07 para incluir retratos confirmados. |
| 2.2 | `tests/informacion-html.test.mjs`, `tests/informacion.test.mjs` | HTTP y catálogo | 53/53 | HTTP 200 sin los datos sintéticos de acceso. | Localidad, datos confirmados y vínculo HTTPS exacto en el HTML. | Acceso pendiente, datos parciales, enlace inválido, enlace provisional y enlace real con dirección e indicaciones pendientes. | Sin refactor. |
| 3.1 | `tests/informacion-html.test.mjs`, `tests/informacion.test.mjs` | HTTP y catálogo | 53/53 | HTTP 200 sin la sección de preguntas confirmadas. | Pregunta confirmada en `details` inicialmente cerrado, con `summary` y respuesta en HTML. | Borradores solo en revisión, preguntas sin valor legible y preguntas vinculadas a una o varias propuestas. Se conserva el alcance de C-07 y el pernocte queda a consulta. | Sin refactor. |
| 3.2 | `tests/informacion-html.test.mjs`, `tests/informacion-revision.test.mjs` | HTTP | 53/53 | HTTP 200 sin el cierre de contacto. | Enlaces directos a Instagram y a WhatsApp con el número y el mensaje general de fixture. | Instagram permanece con mensaje pendiente en fixture y con número y mensaje pendientes en el catálogo real. El borrador de revisión es texto. | Sin refactor. |
| 4.1 | `tests/informacion-revision.test.mjs` | HTTP y salida estática | 53/53 | HTTP 404 con Astro en desarrollo. | HTTP 200 con las cuatro secciones en orden y enlaces de navegación. | IDs únicos, inventario editorial, enlace real, 404 en preview y ausencia de la ruta en el build. | Se conserva `BaseLayout` y la navegación de C-05. |

## Contrato para C-11

Montar los bloques en la principal después de Propuestas en este orden. Construir los enlaces con `destinosHabilitados` y habilitar cada fragmento cuando el bloque se incluya en la página. Para comprobar si se renderizan Nosotros y Preguntas frecuentes, consultar `leerNosotros` con el mismo resolver de derivados y `leerPreguntasGenerales`, ambos en modo público. Usar la consulta general del cierre como acción de la principal y conservar el ámbito personalizado de «Armá tu propuesta» en el conjunto de C-07.

| Orden | Componente | Fragmento |
| --- | --- | --- |
| 1 | `Nosotros.astro` | `#nosotros` |
| 2 | `Ubicacion.astro` | `#ubicacion` |
| 3 | `PreguntasFrecuentes.astro` | `#preguntas-frecuentes` |
| 4 | `CierreContacto.astro` | `#consulta` |

## Aprobaciones para C-10

| Pendiente | Unidades o medios | Responsable |
| --- | --- | --- |
| PA-07 | `identidad.el-camello.retratos`, selección, identidad, uso autorizado, contexto y alternativo de cada retrato. C-04 identifica como faltantes el retrato de la dueña y la imagen familiar. | Dueña elige, identifica y autoriza. Franco prepara los derivados. |
| PA-08 | `contacto.canales.direccion`, `indicaciones` y recorrido real desde `enlaceMapa`. Verificar `whatsapp` y aprobar `mensajeGeneral` y los restantes ámbitos de C-05. | Dueña y responsable comercial verifican datos y acceso. Franco comprueba los destinos y registra la aprobación. |
| PA-09 | `identidad.el-camello.historia` y `faqs.{exclusividad,tamano-grupo,como-reservar}.contenido`. | Franco redacta y la dueña aprueba la redacción. |
| PA-10 | `faqs.{verano,pernocte}.contenido`. Confirmar temporada de pileta y las condiciones de pernocte sujeto a consulta. | Dueña confirma las condiciones. |

Consultar el [inventario original de C-04](../../../documentacion/revision-medios/faltantes-c04.md) y los [pendientes editoriales consolidados](../../../knowledge-base/10_preguntas_abiertas.md).

## Navegador

Playwright CLI 0.1.25 y Chrome for Testing 158.0.8127.36 en Windows. Pasaron 45 comprobaciones en cinco perfiles: escritorio de 1440 × 900 con y sin JavaScript, móvil táctil emulado de 390 × 844 con y sin JavaScript y móvil táctil emulado de 320 × 844 sin JavaScript y con movimiento reducido. Los cuatro fragmentos llevan el foco a su sección, con contorno visible de 3 px mediante teclado. Las preguntas abren y cierran con Enter y Espacio o dos toques, conservan el foco y la posición y permiten que Tab siga al próximo control. Las cinco preguntas generales, la localidad, los estados editoriales y el borrador de WhatsApp se leyeron en el recorrido. Los perfiles mantuvieron el ancho de la ventana sin desplazamiento horizontal.

Los enlaces visibles de Maps e Instagram tienen sus destinos confirmados y la carga de la página registró cero solicitudes a terceros. La revisión de C-10 conserva la comprobación física del ingreso y del itinerario. La prueba con el contacto real se hará después de confirmar el destinatario y el mensaje general.
