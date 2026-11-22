# nosotros-e-informacion-practica Specification

## Purpose

Permitir que quien organiza un encuentro conozca a la familia que recibe a los grupos, encuentre información para llegar y resuelva dudas generales antes de iniciar su consulta.

## Requirements

### Requirement: Historia familiar y retratos identificados

Nosotros SHALL leer el relato de la fuente editorial compartida. El relato SHALL relacionar el nombre del parador con el cerro El Camello y atribuir los más de 15 años a la experiencia de la familia en complejos turísticos y recreativos. La salida pública SHALL mostrar el relato solo con aprobación editorial. Solo SHALL mostrar retratos cuya identidad y uso en Nosotros estén aprobados y cuyo recurso exista. Cuando falten retratos, el texto disponible SHALL conservar su lectura y la revisión SHALL identificar el faltante.

#### Scenario: Leer un relato aprobado con un retrato identificado

- **WHEN** la dueña aprueba el relato y confirma la identidad y el uso de un retrato disponible
- **THEN** el visitante lee la relación con el cerro y la experiencia de la familia y puede identificar el retrato según el contexto autorizado
- **AND** el relato carece de afirmaciones sobre la antigüedad del predio

#### Scenario: Revisar un relato provisional y un medio sin identificar

- **WHEN** el relato está pendiente de aprobación y el único candidato a retrato carece de identificación o autorización de uso
- **THEN** la revisión muestra el borrador como provisional y señala el faltante de retrato
- **AND** la composición pública excluye el borrador y el retrato no validado

### Requirement: Localidad y acceso con destino validado

Ubicación y acceso SHALL mostrar la localidad confirmada, Cacheuta, Mendoza. La dirección y las indicaciones públicas SHALL corresponder a datos confirmados de forma individual. La acción para consultar la ruta SHALL abrir el destino exacto de la entrada validado para el predio. Ante un destino pendiente, provisional o inválido, se SHALL conservar el texto disponible sin emitir esa acción. Cargar la sección SHALL preservar la lectura de la información con independencia del servicio cartográfico y sin solicitudes a ese servicio hasta la acción explícita del visitante.

#### Scenario: Encontrar la entrada al predio

- **WHEN** están confirmados la dirección, las indicaciones y el enlace al acceso exacto
- **THEN** el visitante lee los datos en la página y la acción «Cómo llegar» permite consultar el itinerario hacia la entrada validada
- **AND** la visita a la página por sí sola no solicita recursos cartográficos

#### Scenario: Mostrar la localidad antes de validar el acceso

- **WHEN** Cacheuta está confirmada y la dirección, las indicaciones o el destino aún requieren confirmación
- **THEN** se muestra la localidad y cualquier indicación ya confirmada
- **AND** la revisión identifica los datos pendientes y, si el destino falta o es inválido, el sitio no propone una ruta inferida a partir del nombre o la localidad

#### Scenario: Consultar el mapa con dirección e indicaciones pendientes

- **WHEN** la localidad y el enlace aprobado para consultar la ruta están disponibles y siguen pendientes la dirección o las indicaciones
- **THEN** «Cómo llegar» abre el enlace aprobado y la revisión identifica por separado los datos de acceso pendientes

### Requirement: Preguntas frecuentes generales accesibles

La sección SHALL leer preguntas y respuestas generales de la colección compartida. Las preguntas vinculadas a propuestas SHALL aparecer solo en las fichas correspondientes. La revisión SHALL distinguir los borradores y la composición pública SHALL omitir preguntas sin aprobación. Cuando se publique el pernocte, su respuesta SHALL mantenerlo sujeto a consulta y condiciones. El visitante SHALL poder leer las respuestas disponibles con tacto y teclado, con foco visible y sin depender de JavaScript.

#### Scenario: Abrir y cerrar una respuesta sin JavaScript

- **WHEN** una pregunta general está disponible y el visitante usa el teclado o toca su control
- **THEN** puede mostrar y ocultar la respuesta, percibir su estado y avanzar hasta el siguiente elemento sin quedar atrapado

#### Scenario: Mantener preguntas de distintos ámbitos en una sola fuente

- **WHEN** la colección contiene una pregunta general confirmada, otra general provisional y una exclusiva de una propuesta
- **THEN** la sección pública ofrece la general confirmada y la revisión identifica la provisional
- **AND** la pregunta específica se conserva en su ficha y no se incorpora a las generales

### Requirement: Instagram oficial y consulta general de cierre

El cierre SHALL mostrar el acceso al perfil oficial de Instagram tomado del contacto compartido cuando esté confirmado. SHALL usar el ámbito de consulta general de C-05 y ofrecer el enlace a WhatsApp solo con el número y el mensaje general aprobados y utilizables. El acceso a Instagram SHALL ser un enlace directo. Cargar el cierre por sí solo SHALL preservar su lectura sin solicitar recursos a Instagram.

#### Scenario: Usar un canal confirmado desde el cierre

- **WHEN** el perfil de Instagram y los datos de consulta general son aptos para uso público
- **THEN** cada enlace abre el destino confirmado y WhatsApp precarga el mensaje general

#### Scenario: Mantener disponible Instagram con WhatsApp pendiente

- **WHEN** el perfil está confirmado pero el número o el mensaje general todavía requiere revisión
- **THEN** sigue disponible el enlace a Instagram y el cierre carece de una acción de WhatsApp
- **AND** la revisión puede mostrar el borrador de mensaje como ejemplo no accionable

### Requirement: Revisión local y contrato de integración

El proyecto SHALL ofrecer una vista interna de desarrollo que reúna las secciones en orden, con destinos válidos y estados editoriales identificables. La vista y sus ejemplos SHALL quedar fuera de la salida estática. Los bloques SHALL quedar disponibles para integrar como secciones de la principal y sus enlaces de navegación públicos SHALL habilitarse cuando existan los destinos. La principal publicada SHALL conservar la composición existente durante C-08.

#### Scenario: Recorrer las secciones antes del montaje público

- **WHEN** Franco abre la vista interna durante el desarrollo
- **THEN** puede recorrer Nosotros, Ubicación y acceso, Preguntas frecuentes y el cierre en ese orden con controles y destinos válidos en ese entorno
- **AND** los pendientes se identifican sin ofrecer un enlace cartográfico de ejemplo ni un contacto de prueba accionable

#### Scenario: Verificar la salida estática

- **WHEN** se sirve el build de C-08
- **THEN** la URL interna responde HTTP 404 y sus datos de revisión quedan fuera del build
- **AND** la principal y las fichas conservan su comportamiento y la navegación pública evita las anclas aún sin montar
