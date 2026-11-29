# presentacion-de-propuestas Specification

## Purpose

Permitir que quienes organizan un encuentro en El Camello reconozcan las propuestas adecuadas, abran los detalles directamente y consulten por WhatsApp con el contexto de la ocasión.

## Requirements

### Requirement: Tres bloques de propuesta y un bloque de contacto al final

El conjunto SHALL tener un bloque por público acordado, con título, resumen, acceso a la ficha e imagen pertinente cuando esos datos puedan mostrarse en el entorno correspondiente. Cada acceso al detalle SHALL apuntar a un destino existente. «Armá tu propuesta» SHALL ser el último bloque de contacto del conjunto, utilizar el ámbito personalizado y carecer de página propia.

#### Scenario: Encontrar la ocasión en el conjunto de propuestas

- **WHEN** se recorre el conjunto con los tres registros disponibles para ese entorno
- **THEN** se distinguen empresas, cumpleaños de adultos y encuentros de primaria organizados por padres
- **AND** cada bloque enlaza a su propia ficha y «Armá tu propuesta» cierra el conjunto con una consulta personalizada cuando esté habilitada

#### Scenario: El destino o la foto todavía no está disponible

- **WHEN** un bloque no tiene ficha habilitada en el entorno o falta una foto pertinente
- **THEN** no se emite un enlace a la ficha ausente ni una imagen rota o atribuida sin validar

### Requirement: Detalles con entrada directa y contenido de la propuesta

Cada ficha SHALL ser comprensible al abrir su URL directamente, con un título identificable, descripción, incluidos, opcionales, condiciones, imágenes y FAQs propias cuando haya datos disponibles para el entorno correspondiente. El bloque y su ficha SHALL compartir una fuente de contenido. Los incluidos y opcionales SHALL distinguirse y no se deducirán capacidades, disponibilidad, servicios incluidos ni contexto de eventos a partir de imágenes o de otras propuestas.

#### Scenario: Entrar por un enlace compartido

- **WHEN** alguien abre directamente la ficha de un público disponible
- **THEN** encuentra su título y los contenidos disponibles de esa propuesta sin recorrer la principal
- **AND** puede distinguir incluidos de opcionales y encuentra una forma de volver a la principal, o a su sección de propuestas si ya existe en ese entorno

#### Scenario: Cambiar un dato compartido o consultar otra ficha

- **WHEN** se corrige el título en la fuente o se abre la ficha de otro público
- **THEN** el título actualizado coincide entre bloque y detalle para la primera propuesta
- **AND** la otra ficha conserva sus servicios, condiciones y FAQs sin incorporar los de la primera

### Requirement: Separación de revisión local y salida estática

La revisión local SHALL permitir recorrer las tres fichas antes de validar sus nombres y slugs, identificar los datos provisionales y los faltantes, y navegar sin usar URLs públicas de ejemplo. Cumpleaños SHALL usar `/cumpleanos` en desarrollo y tras su aprobación editorial. La salida estática SHALL generar fichas con slugs validados, válidos y únicos y títulos confirmados. El contenido público SHALL mostrar datos habilitados por estado editorial y omitirá los precios mientras su publicación no esté aprobada.

#### Scenario: Revisar una propuesta cuya aprobación sigue pendiente

- **WHEN** una ficha mezcla datos confirmados con un título, duración, medio, FAQ o precio sin aprobar
- **THEN** la revisión local identifica ejemplos y faltantes que correspondan con la fuente
- **AND** la salida pública excluye los ejemplos, imágenes sin asociación de uso aprobada y rutas de revisión

#### Scenario: Publicar un destino aprobado

- **WHEN** se genera el sitio con un registro cuyo título y slug son confirmados y el slug cumple el formato y es único
- **THEN** la ficha responde en su URL pública y su enlace corresponde a esa propuesta
- **AND** si el slug sigue provisional, está vacío, tiene formato inválido o existe una colisión, no se genera una ruta ambigua ni se elige arbitrariamente una propuesta

#### Scenario: Solicitar una ficha inexistente

- **WHEN** se abre un identificador local desconocido o un slug ausente en su entorno, incluida una URL interna en la salida pública
- **THEN** la solicitud responde HTTP 404 sin reutilizar datos de otra ficha
- **AND** la URL de detalle inexistente ofrece una salida hacia un destino disponible

### Requirement: Consulta contextual por ficha

Cada ficha SHALL usar el ámbito de consulta de su propuesta. La acción del último bloque SHALL usar el ámbito personalizado. Ambos SHALL aplicar el contrato de confirmación de número y mensaje establecido por la consulta de WhatsApp contextual.

#### Scenario: Consultar con datos confirmados

- **WHEN** están confirmados el destino y el mensaje del ámbito seleccionado
- **THEN** el enlace de la ficha abre el mensaje de su propuesta y el bloque personalizado abre su propio mensaje

#### Scenario: Consultar con datos sin confirmar

- **WHEN** el número o mensaje del ámbito solicitado no puede usarse públicamente
- **THEN** la ficha o bloque permanece legible sin un enlace a WhatsApp
- **AND** la revisión local puede mostrar el estado y un ejemplo de mensaje como texto no accionable
