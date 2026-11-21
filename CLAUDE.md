# Parador El Camello — Instrucciones para Agentes

Instrucciones específicas del repositorio `web/`, con destino operativo Codex. `CLAUDE.md` conserva una copia idéntica por compatibilidad; modificar ambos juntos. La carpeta contenedora `ElCamello/` incluye los originales y herramientas externas al repositorio.

## Stack Tecnológico

| Capa | Tecnología aprobada | Versión |
|---|---|---|
| Páginas y generación del sitio | Astro, con contenido generado antes de la visita. | `7.4.13`, fijada en C-01. |
| Datos y comportamiento | TypeScript, configuración estricta. | `6.0.3`, fijada en C-01. |
| Verificación de tipos Astro | `@astrojs/check`. | `0.9.12`, fijada en C-01. |
| Entorno de desarrollo verificado | Node.js y npm. | Node `24.19.0`; npm `11.17.0`. |
| Estilos | CSS estándar, variables compartidas y estilos por componente. | Según soporte de los navegadores objetivo por definir. |
| Componentes interactivos | React cuando aporte una necesidad concreta. | Se fijará si se incorpora la integración. |
| Contenido | Archivos TypeScript compartidos entre principal y propuestas. | Sin motor de base de datos. |
| Fotografías | Selección dentro del repositorio, procesada con herramientas de imágenes de Astro. | Configuración por definir al implementar. |
| Videos y animación | Herramientas y distribución pendientes. | Sin proveedor ni librería elegidos. |

Detalle: [descripción general](knowledge-base/02_descripcion_general.md). El lanzamiento es una web pública de presentación: principal y cuatro páginas de propuestas, con venta personalizada mediante enlaces contextuales a WhatsApp. No incluye backend, base de datos, cuentas, CMS, agenda, reservas automáticas, pagos ni analítica.

## Base de Conocimiento

Leer los documentos relevantes antes de proponer o implementar. La KB distingue decisiones aprobadas, propuestas técnicas y pendientes; las confirmaciones posteriores prevalecen sobre antecedentes históricos.

| Archivo | Cuándo leerlo |
|---|---|
| [Índice y precedencia](knowledge-base/README.md) | Recuperar el contexto y localizar fuentes. |
| [01 — Visión y objetivos](knowledge-base/01_vision_y_objetivos.md) | Propósito, alcance e impacto visual. |
| [02 — Descripción general](knowledge-base/02_descripcion_general.md) | Stack e integraciones aprobadas. |
| [03 — Actores y roles](knowledge-base/03_actores_y_roles.md) | Públicos y responsabilidades comerciales/editoriales. |
| [04 — Modelo de datos](knowledge-base/04_modelo_de_datos.md) | Contenidos TypeScript y referencias a medios; no una base de datos. |
| [05 — Reglas de negocio](knowledge-base/05_reglas_de_negocio.md) | Oferta, comunicación, publicación y medios. |
| [06 — Funcionalidades](knowledge-base/06_funcionalidades.md) | Historias y criterios de aceptación. |
| [07 — Flujos principales](knowledge-base/07_flujos_principales.md) | Recorridos del visitante y revisión/publicación. |
| [08 — Arquitectura propuesta](knowledge-base/08_arquitectura_propuesta.md) | Estructura técnica, componentes y recursos. |
| [09 — Decisiones y supuestos](knowledge-base/09_decisiones_y_supuestos.md) | Decisiones cerradas y sus motivos. |
| [10 — Preguntas abiertas](knowledge-base/10_preguntas_abiertas.md) | Qué falta confirmar, quién decide y qué etapa bloquea. |

No exigir resolver todos los pendientes de prioridad Alta antes de C-01: respetar el momento indicado en cada fila. No publicar cifras, condiciones, precios, nombres, contactos ni contextos de imágenes sin la validación correspondiente. Franco redacta y la dueña confirma el contenido comercial.

## Skills Disponibles

Estos son roles de trabajo dentro de Codex, no agentes o servicios adicionales obligatorios. Cargar solo las skills pertinentes; los ejemplos y recomendaciones de una skill no cambian el stack ni autorizan instalaciones.

| Rol / tarea | Skills | Ubicación |
|---|---|---|
| Dirección visual y UI | `frontend-design` | [.agents/skills/frontend-design/SKILL.md](.agents/skills/frontend-design/SKILL.md) |
| Animaciones e interacción | `animate` | [.agents/skills/animate/SKILL.md](.agents/skills/animate/SKILL.md) |
| Revisión UX y accesibilidad | `web-design-guidelines` | [.agents/skills/web-design-guidelines/SKILL.md](.agents/skills/web-design-guidelines/SKILL.md) |
| Exploración y comprobación en navegador | `playwright-cli` | [.agents/skills/playwright-cli/SKILL.md](.agents/skills/playwright-cli/SKILL.md) |
| Explorar / proponer / implementar | `openspec-explore`, `openspec-propose`, `openspec-apply-change` | `.agents/skills/<nombre>/SKILL.md` |
| Revisar artifacts / sincronizar / archivar | `openspec-update-change`, `openspec-sync-specs`, `openspec-archive-change` | `.agents/skills/<nombre>/SKILL.md` |
| Fundación y documentación | `active-orchestrator`, `discovery-research`, `kb-creator`, `roadmap-generator` | Skills globales; resolver desde el catálogo y registro actuales. |
| Capacidades e instrucciones del proyecto | `find-skills`, `agents-md-generator` | Globales: carpetas `find-skill` y `agent-instruction`, respectivamente. |
| Utilidades puntuales | `openai-docs`, `review-agent`, `skill-installer` | Skills de sistema de Codex; comprobar disponibilidad actual. |

> Los compact rules de cada skill los resuelve el orquestador desde `.atl/skill-registry.md` (generado por `skill-registry`; no versionado — no está en el repo).

El registro es un cache local. Si falta después de clonar o cambiar de equipo, regenerarlo desde las skills y fuentes existentes; no copiar rutas absolutas de otra máquina ni asumir que las skills globales están instaladas.

**Herramientas:** Astro Docs MCP es la fuente principal para Astro; Context7, para las demás bibliotecas. Stitch apoya el diseño; Chrome DevTools, el diagnóstico. Playwright CLI y una suite de tests persistente son capacidades diferentes. Comprobar las herramientas expuestas en el chat: configuración, instalación y conexión verificada no garantizan disponibilidad actual. Ver [configuración MCP](documentacion/herramientas/configuracion-mcp.md), [Playwright local](documentacion/herramientas/playwright-cli-local.md) e [inventario de skills](documentacion/herramientas/instalacion-skills.md).

## Roadmap de Changes

El índice completo de [CHANGES.md](CHANGES.md) reúne **14 changes en cinco fases**. C-03 establece la dirección inicial y su prototipo. C-12 lleva esa identidad al sitio integrado y revisa la experiencia con Franco.

- C-01: cimientos.
- C-02 a C-05: contenido, dirección visual, medios y estructura.
- C-06 a C-09: secciones y páginas de la experiencia.
- C-10 y C-11: revisión editorial, integración funcional y SEO.
- C-12: diseño integral y movimiento.
- C-13: verificación integral y ajustes.
- C-14: publicación y entrega.

La cadena estructural de nueve changes es `C-01 → C-03 → C-04 → C-09 → C-10 → C-11 → C-12 → C-13 → C-14`. Consultar las demás dependencias en el índice. C-11 integra la principal y su navegación. C-12 define el acabado visual.

**Primer change:** C-01, nombre CLI `foundation-setup`, rama `feature/change_1`. Los IDs documentales C-01, C-02, etc. corresponden a ramas `feature/change_1`, `feature/change_2`, etc.; no son los nombres kebab-case usados por OpenSpec.

## Reglas Duras (específicas del proyecto)

Estas reglas fueron confirmadas con Franco. Complementan las instrucciones activas del agente; no se presupone la existencia de un archivo global de Claude.

1. **Una rama por change.** NUNCA trabajar un change en otra rama → usar `feature/change_x`, con su número sin cero inicial. Comprobar rama y estado de Git antes de modificar; no trasladar, descartar ni mezclar trabajo ajeno para cambiar de rama. Consultar cualquier conflicto con cambios existentes.
2. **Control humano de Git.** NUNCA commitear, pushear ni mergear sin pedido o confirmación explícita para esa operación. Aprobar un diseño, una propuesta o su implementación no concede ese permiso. Presentar el resultado revisable antes de solicitarlo.
3. **Consultar decisiones, no hechos comprobados.** Consultar cuando haga falta criterio humano o exista ambigüedad material de alcance, diseño, tecnología o interpretación de datos; presentar el análisis de la regla 13 y esperar la respuesta. Agrupar preguntas relacionadas. Avanzar autónomamente con tareas mecánicas sustentadas en hechos verificados y decisiones ya aprobadas; no pedir una nueva confirmación para documentarlos. No reabrir decisiones cerradas ni presentar información inventada como un hecho confirmado. El contenido provisional para desarrollo puede elaborarse cuando esté autorizado y quede claramente identificado y registrado, sin convertirlo en aprobación comercial o de publicación. Mantener los permisos específicos exigidos para Git, dependencias, diseño y demás acciones protegidas.
4. **TypeScript estricto.** Usar modo estricto y evitar `any`. Ante una excepción necesaria, explicar el motivo y consultarlo antes de introducirla.
5. **Interactividad justificada.** Partir de Astro, CSS estándar y JavaScript puntual. Consultar antes de incorporar React o una biblioteca adicional, explicando qué necesidad concreta resuelve. No instalar frameworks sugeridos por referencias o skills por rutina.
6. **Movimiento accesible.** Respetar la preferencia de movimiento reducido. Mantener texto, navegación y contacto utilizables cuando una animación no se ejecute; no obligar a completar una secuencia de scroll para acceder a la información.
7. **Calidad visual y móvil.** El impacto visual y la comprensión de la oferta son centrales. Verificar composición e interacción en móvil y desktop; una captura o composición de Stitch no prueba fluidez. Adaptar referencias a la identidad cálida de El Camello y validar las decisiones visuales con Franco.
8. **Recursos gratuitos y medios protegidos.** Usar únicamente recursos gratuitos. NUNCA comprar recursos. No contratar servicios sin autorización explícita. Incorporar al repo solo fotografías seleccionadas y preparadas; conservar originales y archivos de edición fuera, sin modificarlos. La distribución de videos sigue pendiente y requiere decisión basada en pruebas.
9. **Alcance y contenido confirmados.** Mantener las cuatro propuestas y el último bloque «Armá tu propuesta», sin quinta página. Centralizar contenido en TypeScript. No añadir seguimiento, formularios, sistemas o promesas comerciales fuera del alcance aprobado. Registrar las dudas y resolverlas en la etapa correspondiente antes de publicar.
10. **Documentación en español.** Redactar instrucciones y artifacts en español; conservar encabezados estructurales y términos normativos que exija el esquema OpenSpec activo.
11. **Mantenimiento documental autónomo y comunicación.** Revisar el impacto documental al finalizar una sesión, un change, una corrección u otro trabajo pertinente. Actualizar la KB y los documentos afectados sin pedir autorización adicional para registrar hechos verificados o decisiones aprobadas: versiones, comandos, estados de tareas y changes, pendientes resueltos y enlaces. Contrastar estados con el CLI y resultados con su evidencia; no declarar completado trabajo sin verificar. Informar a Franco qué se actualizó, por qué y qué queda pendiente de decisión. El aviso no reemplaza la actualización; si faltan datos o criterio humano, consultar sin inventar información.
12. **Vigencia documental y conservación del contexto.** Revisar regularmente la KB y los documentos pertinentes, y al cerrar trabajos que puedan afectarlos, para detectar información vencida, contradictoria o irrelevante. Corregir o retirar autónomamente la obsolescencia inequívoca tras contrastarla con evidencia y decisiones vigentes, e informar el cambio al cierre. Consultar antes de eliminar cuando haya ambigüedad, interpretación o riesgo de perder histórico útil: presentar archivos, datos, motivo y tratamiento propuesto, y esperar confirmación. No borrar decisiones vigentes ni reescribir antecedentes históricos solo por su antigüedad.
13. **Decisiones con alternativas y análisis.** Al presentar una decisión, incluir todas las alternativas viables y relevantes, sin ocultar opciones reales ni enumerar variantes puramente teóricas. Comparar ventajas, desventajas y consecuencias pertinentes —coste, tiempo, mantenimiento, rendimiento y aprendizaje, cuando apliquen— con profundidad proporcional a la decisión. Dar una recomendación justificada y explicar incertidumbres, supuestos o evidencia que falte; facilitar que Franco elija con criterio.

14. **Explicación detallada al entregar una propuesta.** Al terminar cada `propose`, explicar el change en español y con suficiente detalle para que Franco pueda entenderlo y evaluarlo desde el chat. Describir el problema u objetivo, cómo funciona hoy la parte afectada, qué se agregará o modificará, cómo se implementará y qué verá o podrá hacer el usuario cuando corresponda. Incluir un ejemplo concreto si aclara el flujo, las decisiones técnicas y sus tradeoffs relevantes, el alcance, las dependencias, las verificaciones previstas y las preguntas que sigan abiertas. Distinguir lo propuesto de lo ya aprobado o implementado y enlazar los artefactos de OpenSpec para quien quiera revisar más. Priorizar la comprensión sobre la brevedad.

## Flujo de Trabajo

1. Recuperar el contexto y leer la KB pertinente, estas reglas y [CHANGES.md](CHANGES.md).
2. Consultar `openspec list --json` y, para un change existente, `openspec status --change "<nombre>" --json`. El CLI es la fuente de estado; los checks del roadmap no lo sustituyen. Revisar dependencias y pendientes aplicables.
3. Comprobar Git y trabajar en la rama `feature/change_x` correspondiente antes de escribir artifacts o implementación del change. Con trabajo previo que impida hacerlo sin mezclar cambios, consultar cómo proceder; no crear commits para despejarlo.
4. Usar la skill OPSX correspondiente. Por ejemplo, `/opsx:propose foundation-setup` prepara artifacts revisables; no autoriza automáticamente `/opsx:apply foundation-setup`. Crear estructuras y obtener instrucciones mediante el CLI, no manualmente.
5. Resolver las skills del dominio y las decisiones pendientes con Franco. Implementar y verificar el alcance autorizado según la gobernanza y las instrucciones de pruebas activas, sin tests vacíos ni afirmaciones de calidad sin evidencia.
6. Presentar cambios, comprobaciones y pendientes. Commits, pushes y merges necesitan autorización explícita. Archivar mediante `/opsx:archive <nombre>` cuando se solicite y se cumplan sus instrucciones; archivar no implica autorización para Git.
7. Actualizar autónomamente documentación y estado a partir de hechos verificados y decisiones aprobadas, comunicar el resultado y consultar solo las dudas o riesgos indicados en las reglas 3, 11 y 12. Mantener sincronizados `AGENTS.md`/`CLAUDE.md` y conservar en memoria las decisiones y el próximo paso.

Este documento no inicia un change, no crea ramas y no autoriza publicar el sitio. La configuración externa de publicación se prepara para revisión antes de ejecutarla, conforme a C-14 y la gobernanza aplicable.
