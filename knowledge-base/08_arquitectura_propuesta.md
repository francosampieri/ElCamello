# Arquitectura propuesta

Las tecnologías y versiones verificadas están en [02](02_descripcion_general.md). C-01 creó la base técnica estática, C-02 implementó el catálogo editorial reutilizable y C-15 llevó la base visual a la principal, las fichas y la galería.

## Patrones aplicados

| Patrón | Dónde se usa | Propósito |
|---|---|---|
| Generación de páginas | Principal y propuestas Astro. | Publicar contenido informativo preparado y compartible. |
| Componentes reutilizables | Navegación, tarjetas, botones, FAQs y estructuras de propuesta. | Mantener consistencia y facilitar cambios. |
| Datos separados de presentación | Módulos TypeScript. | Reutilizar una fuente de contenido entre principal y detalle. |
| Interactividad selectiva | Scripts TypeScript para navegación, recorridos, preguntas y galería. | Incorporar comportamiento donde aporta valor y conservar el acceso al contenido con movimiento reducido. |
| Variables de diseño | Colores, espacios y tipografías compartidos. | Aplicar los roles de la [identidad visual aprobada por Franco](11_identidad_visual.md) con CSS estándar. |

## Estructura del sitio

```text
web/
├── knowledge-base/            Documentación consolidada
├── discovery/                 Discovery aprobado
├── documentacion/             Fuentes y revisión de medios
├── investigacion/             Antecedentes de referentes
├── openspec/                  Especificaciones del proyecto
├── package.json               Versiones directas y comandos actuales
├── package-lock.json          Árbol reproducible de dependencias
├── tests/sitio.test.mjs        Recorrido HTTP local y builds de prueba
├── tests/contenido.test.mjs    Consultas, edición y referencias del catálogo
├── src/
│   ├── pages/index.astro       Página principal
│   ├── pages/galeria.astro     Galería a pantalla completa
│   ├── pages/propuestas/       Ruta estática de detalle por slug aprobado
│   ├── layouts/BaseLayout.astro Layout base compartido
│   ├── styles/global.css      Variables visuales y estilos comunes
│   ├── components/            Componentes compartidos de la experiencia
│   ├── data/                  Datos editoriales y consultas compartidas
│   ├── scripts/               Comportamiento de los componentes
│   └── assets/medios/         Derivados WebP seleccionados
└── public/fuentes/            Tipografías WOFF2 y licencias
```

Desde la raíz `web/`, `../fotos/Fotos` contiene originales y `../tmp` derivados auxiliares. No se incluyen en el build ni se trasladan íntegros al repositorio. No se crea todavía una carpeta definitiva de videos: su distribución está pendiente.

## Componentes y comportamiento

Los componentes Astro organizan contenido y estructura. El CSS de cada componente describe su presentación, con variables compartidas para decisiones visuales comunes. React se incorpora solo cuando simplifique una interacción concreta o permita adaptar un componente adecuado; no es obligatorio para portada, texto o cada animación.

Los recorridos y el movimiento de C-15 se implementaron con CSS y TypeScript. `FranjaFotos.astro` comparte el carrusel entre la principal y las fichas. Los encuadres y la continuidad entre secciones se revisarán con el material predefinitivo. Ver el [registro de C-15](../openspec/changes/archive/2026-11-24-diseno-frontend-por-secciones/registro.md).

`src/pages/index.astro` compone Presentación, El Parador, Propuestas, Nosotros, Ubicación, Preguntas frecuentes, Contacto y Galería. Los bloques leen el catálogo compartido o sus selecciones de muestra en desarrollo. El build público aplica los estados editoriales. La navegación de la principal actualiza la sección activa al hacer scroll. Ver [cómo abrir la principal](../README.md#abrir-el-sitio).

`ConjuntoPropuestas.astro` enlaza las fichas que usa `FichaPropuesta.astro`. La ruta `/propuestas/<segmento>/` usa IDs en desarrollo y slugs aprobados en el build. Una ficha vuelve a `/#propuestas`. La salida genera `404.html` para los destinos inexistentes. Las fotos aptas para incluir en el sitio se registran mediante imports explícitos en `src/data/fotos.ts`.

## Tratamiento de medios

Las fotografías seleccionadas se importan desde `src/assets/medios` y Astro prepara las salidas. Los archivos de `public` se sirven sin ese procesamiento automático. C-04 verificó los primeros tres derivados y los enlazó al catálogo con detalles de contexto y revisión. Ver [faltantes por sección](../documentacion/revision-medios/faltantes-c04.md) y [pedido de portada](../documentacion/revision-medios/pedido-portada.md).

Los videos requieren exportación y compresión específicas; Astro no sustituye esa preparación. Se evaluarán peso, calidad, carga móvil y cuotas del proveedor antes de fijar alojamiento. El diseño de portada elegirá la versión horizontal o vertical apropiada y mantendrá un respaldo estático.

**Propuesta de verificación técnica:** observar carga inicial, estabilidad visual, fluidez de scroll, comportamiento táctil, uso de recursos y alternativas cuando el movimiento o video no puedan ejecutarse. Los dispositivos y presupuestos cuantitativos se acordarán al implementar; no se inventan umbrales de aceptación.

## Seguridad y datos

No hay autenticación, autorización de aplicación ni almacenamiento de clientes. Los datos de contacto publicados son contenido público aprobado. No se incluyen credenciales privadas en componentes ni en archivos de contenido versionados.

Los enlaces externos se construyen desde valores controlados; WhatsApp utiliza un mensaje correctamente codificado y el número validado. No se necesita una API key para abrir ese enlace. Los permisos de las cuentas de desarrollo, alojamiento y dominio pertenecen a la operación externa.

`BaseLayout` comparte navegación y pie entre la principal y las fichas. El menú móvil abre un panel y conserva un desplegable nativo como respaldo. La revisión local permite probar anclas entre páginas y consultar borradores. La salida pública incluye la acción de WhatsApp cuando están confirmados el destinatario y el mensaje de ese contexto. Ver [ubicación de los datos](../README.md#dónde-editar).

## Variables de entorno

No hay variables de entorno obligatorias cerradas en esta fase. Dominio canónico y contacto necesitarán una configuración central, cuyo formato definitivo se decidirá al implementar. No se crearán nombres ficticios de secretos ni credenciales de servicios todavía no elegidos.

## Despliegue y mantenimiento

Vercel es el alojamiento previsto por el acuerdo anterior. La publicación requiere configurar dominio, build y distribución de archivos según las condiciones y límites vigentes del servicio; no se asume capacidad gratuita ilimitada. Esto representa infraestructura simple de publicación, sin backend, contenedores ni base de datos propios.

Las versiones de la base quedaron fijadas en C-01 y se registran en [02](02_descripcion_general.md). El [README raíz](../README.md#verificar) explica el uso de los comandos. `npm run verify` ejecuta `astro check` y las pruebas con `node --test`. Estas comprueban el catálogo, las rutas locales, la generación de builds y el filtro de contenido provisional.

Las verificaciones de instalación limpia, servidor local y propagación de errores están documentadas en [la evidencia de C-01](../openspec/changes/archive/2026-11-19-foundation-setup/verification.md). Las pruebas visuales de la principal, las fichas y la galería se registraron en [C-15](../openspec/changes/archive/2026-11-24-diseno-frontend-por-secciones/registro.md#verificación-al-cierre).

Las futuras agenda y analítica se tratarán mediante un alcance posterior, sin reservar ahora infraestructura innecesaria para ellas.
