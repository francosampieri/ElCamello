# Parador El Camello - Web

Repositorio del sitio web de Parador El Camello, Cacheuta, Mendoza. El sitio usa Astro, TypeScript estricto y CSS estándar. La principal todavía es una página técnica mínima. Los bloques de propuestas y sus cuatro fichas se pueden recorrer en la revisión local de C-07.

## Organización

```text
ElCamello/
├── web/                         Este repositorio y carpeta principal de Codex
│   ├── documentacion/           Relevamiento, estructura, selección de medios y fuentes
│   ├── investigacion/           Investigación de referentes
│   ├── discovery/               Discovery aprobado
│   ├── knowledge-base/          Base de conocimiento consolidada
│   ├── openspec/               Propuestas, requisitos, tareas y verificaciones
│   ├── src/                    Página mínima, fichas, componentes, estilos y datos editoriales
│   ├── tests/                  Pruebas de contenido y comprobaciones HTTP
│   ├── package.json            Dependencias y comandos
│   ├── package-lock.json       Resoluciones reproducibles
│   └── README.md
├── fotos/Fotos/                 Selección audiovisual original, fuera del repositorio
├── administracion/presupuestos/ Documentos comerciales, fuera del repositorio
└── tmp/                         Herramientas y derivados de inspección, fuera del repositorio
```

El Discovery, la base de conocimiento y las instrucciones de agentes se encuentran aquí. [CHANGES.md](CHANGES.md) organiza el desarrollo y [AGENTS.md](AGENTS.md) fija las reglas del proyecto.

## Entorno y desarrollo

Entorno comprobado: Node `24.19.0` y npm `11.17.0`. Dependencias directas fijadas: Astro `7.4.13`, TypeScript `6.0.3` y `@astrojs/check` `0.9.12`. El lockfile registra sus resoluciones; no usar `latest` para reinstalar.

Desde esta raíz `web/`:

```powershell
npm ci
npm run dev
```

Abrir la URL que muestra Astro en la consola. La aplicación no requiere claves, variables de entorno ni recursos externos para ejecutar esta base; las credenciales de herramientas MCP son independientes del sitio.

| Comando | Función |
|---|---|
| `npm ci` | Instalar las dependencias resueltas en el lockfile. |
| `npm run dev` | Iniciar el servidor de desarrollo. |
| `npm run check` | Comprobar tipos de Astro y TypeScript. |
| `npm run build` | Generar el sitio estático en `dist/`. |
| `npm run preview` | Servir localmente el último build; ejecutar `build` antes. |
| `npm run test:contenido` | Probar las consultas, los estados editoriales y la validación con Node. |
| `npm run test:smoke` | Verificar por HTTP el último build. Ejecutar `build` antes. |
| `npm run test:propuestas` | Probar lectura editorial, revisión local y rutas públicas de propuestas. Ejecutar `build` antes para verificar también el catálogo real. |
| `npm test` | Ejecutar las pruebas de contenido y las comprobaciones HTTP. |
| `npm run verify` | Ejecutar tipos, build y tests en secuencia. El primer fallo detiene el comando. |

Para comprobar cambios, usar `npm run verify`. Los smokes comprueban la respuesta HTTP 200, la identidad en español y el marco de navegación de `/`, además de HTTP 404 para una ruta inexistente. Inician un servidor en un puerto libre y lo cierran al terminar.

La [verificación de C-01](openspec/changes/archive/2026-11-19-foundation-setup/verification.md) registra instalación, reinstalación, controles negativos, resultados y la excepción TDD aceptada para este change. C-01 está archivado y su [especificación](openspec/specs/sitio-estatico-base/spec.md) forma parte del contrato vigente. `node_modules/`, `.astro/` y `dist/` son salidas locales ignoradas por Git.

## Fundación

- [Discovery aprobado](discovery/discovery.md).
- [Base de conocimiento e índice de documentos](knowledge-base/README.md).

## Contenido compartido

Los módulos de [src/data](src/data/) reúnen identidad, contacto, cuatro propuestas, consulta general, instalaciones, actividades, preguntas frecuentes y medios. El bloque de cada propuesta y su ficha comparten `leerPropuesta(id)`, que consulta el registro de C-02 y conserva los datos habilitados para cada vista. El ID es interno y permanece estable aunque cambie el título o el slug. Un ID desconocido devuelve `undefined`.

Un valor `confirmado` conserva su fuente. Un `provisional` aporta un texto o valor para composición y registra qué verificar. Un `pendiente` indica que aún falta un valor utilizable, como el número de WhatsApp validado. Para listar los campos que requieren revisión desde la raíz:

```powershell
node --input-type=module -e "import { listarPendientes } from './src/data/contenido.ts'; console.dir(listarPendientes(), { depth: null })"
```

Por ejemplo, la entrada `propuestas.empresas.titulo` apunta a la unidad `titulo` en [propuestas.ts](src/data/propuestas.ts). Al confirmar el título, sustituí la unidad por `confirmado('Nombre acordado', 'Validación de la dueña')`. La consulta devolverá su valor nuevo y el inventario dejará de mostrar esa entrada. El resto de las revisiones seguirá en el inventario. Los ejemplos de horarios, capacidades, contactos, precios y slugs conservan las validaciones comerciales y editoriales indicadas en [preguntas abiertas](knowledge-base/10_preguntas_abiertas.md).

`validarCatalogo()` informa IDs duplicados o referencias rotas con su ubicación. Una selección de medios `pendiente` carece de ID y figura en el inventario editorial. Una selección con IDs exige que cada uno exista en el catálogo. C-04 incorpora tres derivados WebP en `src/assets/medios/` y sus referencias en el catálogo. La distribución de videos se evaluará en C-09 con exportaciones H/V reales.

Con `npm run dev`, abrí `/revision-medios/` en la dirección que indique Astro para ver la salida optimizada de las fotos. El [pedido de portada](documentacion/revision-medios/pedido-portada.md), el [mapa de faltantes](documentacion/revision-medios/faltantes-c04.md) y la [ficha de C-09](documentacion/revision-medios/ficha-evaluacion-c09.md) documentan el material y sus próximas revisiones.

## Navegación y mensajes de consulta

Ejecutá `npm run dev` y abrí `/revision-navegacion/`. El detalle de muestra permite volver a Propuestas mediante un enlace directo a la sección. En Consulta están los seis borradores para revisar con la dueña. Las dos rutas pertenecen al entorno de desarrollo.

[BaseLayout](src/layouts/BaseLayout.astro) contiene la cabecera, el salto al contenido, la región principal y el pie. El slot recibe el contenido de cada página. Proporcioná al layout destinos construidos con [destinosHabilitados](src/data/navegacion.ts), junto con la ruta y el ID del fragmento que existe en HTML. C-11 conectará las secciones publicadas de la principal.

El número proporcionado por Franco queda en [parador.ts](src/data/parador.ts) con verificación pendiente en WhatsApp. Los mensajes comunes se editan allí y los de cada propuesta en [propuestas.ts](src/data/propuestas.ts). Tras PA-08, registrá el destino en dígitos internacionales y confirmá cada mensaje por separado. El [resolver](src/data/whatsapp.ts) prepara un enlace solo con ambos datos confirmados. `npm run test:navegacion` comprueba los enlaces con datos sintéticos y sin abrir conversaciones.

La [verificación de C-02](openspec/changes/archive/2026-11-20-contenido-centralizado/verification.md) registra las pruebas y el control negativo del flujo.

## Revisar las direcciones visuales

Ejecutá `npm run dev` y abrí `/prototipo-visual/` en la dirección que indique Astro. La página abre con **Aventura**, la dirección que eligió Franco. Podés seguir comparándola con **Encuentro** y **Paisaje** sobre las mismas fotos y el mismo texto. «Qué cambia» detalla el tratamiento de cada opción. La [identidad visual web](knowledge-base/11_identidad_visual.md) recoge los roles de color, la tipografía y los criterios para los próximos changes.

`npm run build` genera la página pública. La dirección de revisión devuelve HTTP 404 en la vista previa de ese build. `npm run verify` incluye la prueba de ese aislamiento, el estado del selector y la navegación básica por anclas.

Ver [registro de revisión de C-03](openspec/changes/archive/2026-11-20-direccion-visual-y-prototipo/revision-visual.md) para los criterios, las fotos de muestra y las decisiones que esperan revisión.

## Revisar la presentación y El Parador

Ejecutá `npm run dev` y abrí `/revision-parador/` en la dirección que muestre Astro. Los enlaces `#presentacion` y `#el-parador` permiten entrar a cada sección. La galería incluye una versión en lista. Los textos rotulados «Borrador para revisar» se leen solo en esta revisión.

C-11 montará [Presentación](src/components/Presentacion.astro) y [El Parador](src/components/ElParador.astro) después de portada y antes de propuestas. Esta vista técnica sirve para revisar el funcionamiento de C-06. El diseño integral del sitio se trabaja en C-12. La ruta de revisión devuelve 404 en el build público. Ver [pruebas y traspaso de C-06](openspec/changes/archive/2026-11-20-presentacion-y-el-parador/verification.md).

## Revisar las propuestas

Ejecutá `npm run dev` y abrí `/revision-propuestas/` en la dirección que muestre Astro. Podés entrar directamente en estas fichas y volver al listado desde cada una.

- Empresas · `/revision-propuestas/empresas/`
- Cumpleaños de adultos · `/revision-propuestas/cumpleanos-adultos/`
- Cumpleaños infantiles · `/revision-propuestas/cumpleanos-infantiles/`
- Encuentros de primaria · `/revision-propuestas/primaria-padres/`

La revisión usa los ejemplos del catálogo, muestra qué datos requieren confirmación y permite leer los mensajes sin abrir WhatsApp. Si agregás un WebP preparado en `src/assets/medios/`, reiniciá Astro para incorporar el archivo al listado de recursos.

El build genera `/propuestas/<slug>/` cuando el título y el slug están confirmados y el slug es único y válido. Hoy el catálogo produce cero fichas públicas. Los precios requieren la decisión comercial PA-06. El build excluye las rutas internas y los derivados sin un uso público aprobado. Una URL inexistente responde HTTP 404 y ofrece regresar al inicio.

C-11 puede montar [ConjuntoPropuestas](src/components/ConjuntoPropuestas.astro) en la principal y enlazar a `/#propuestas`. Al incorporar ese destino, puede conectar el regreso de las fichas a la sección. C-10 revisa los pendientes comerciales y C-12 trabaja la composición visual.

## Revisar Nosotros e información práctica

Ejecutá `npm run dev` y abrí `/revision-informacion/` en la dirección que muestre Astro. El menú lleva a Nosotros, Ubicación y acceso, Preguntas frecuentes y Contacto. «Cómo llegar» abre el enlace de Google Maps confirmado por Franco. Las preguntas se abren con un toque, Enter o Espacio. El cierre ofrece Instagram y muestra el borrador de WhatsApp como texto de revisión.

El inventario señala qué debe confirmarse antes de integrar los bloques. La dueña revisa el relato, las respuestas y la identidad de los retratos. La dirección, las indicaciones, el itinerario de acceso y WhatsApp siguen en PA-08. El build estático responde 404 en la ruta interna. `npm run verify` comprueba el aislamiento, las variantes editoriales y los enlaces de ejemplo.

C-11 monta en orden `#nosotros`, `#ubicacion`, `#preguntas-frecuentes` y `#consulta` después de Propuestas. El [traspaso de C-08](openspec/changes/archive/2026-11-22-nosotros-e-informacion-practica/verification.md) reúne los nombres de los componentes y las aprobaciones necesarias.

## Documentación de partida

- [Estructura del sitio](documentacion/estructura-web.md).
- [Selección audiovisual y faltantes](documentacion/revision-medios/seleccion-y-faltantes.md).
- [Relevamiento aportado por el cliente](documentacion/fuentes/relevamiento-parador.md).
- [Dirección visual investigada](documentacion/fuentes/direccion-visual.md).
- [Investigación de referentes](investigacion/2026-10-30-competidores-el-camello.md).

## Recursos fuera del repositorio

Las rutas `../fotos/Fotos` y `../tmp` se interpretan desde esta raíz `web/`. Al trabajar en otro dispositivo, esos recursos deben descargarse o sincronizarse por separado. El sitio final deberá disponer de sus recursos seleccionados y optimizados mediante el mecanismo que se acuerde durante el desarrollo.

Los originales audiovisuales y los documentos comerciales no se incorporan al repositorio por esta reorganización. Las miniaturas de inspección no son las imágenes finales de publicación.
