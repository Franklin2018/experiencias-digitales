=====================================================================================
# README.md
=====================================================================================
# Nombre del Proyecto

## Estado

Versión

v0.3.0

Fase actual

00-plan-del-proyecto.md

## Tecnologías

- Angular
- NestJS

## Documentación

Toda la documentación se encuentra en la carpeta `/docs`.

## Estado actual

- ✅ Definición
- ✅ Análisis
- ⏳ Arquitectura

=====================================================================================
# 00-plan-del-proyecto.md
=====================================================================================
# Plan General del Proyecto

## Nombre

(Por definir)

---

# Objetivo

Desarrollar una plataforma que permita crear experiencias digitales personalizadas mediante un código QR, integrando diferentes tipos de contenido en una única experiencia interactiva.

---

Fase 0 - Definición
────────────────────────────
✅ Plan del Proyecto
✅ Visión
✅ Alcance

Fase 1 - Análisis
────────────────────────────
✅ Requerimientos
✅ Casos de Uso
✅ Consideraciones

Fase 2 - Diseño
────────────────────────────
✅ Dominio
✅ Mapa Conceptual
✅ Diccionario del Dominio
✅ Relaciones del Dominio
✅ Decisiones Arquitectónicas
✅ Modelo C4 - Nivel 1
✅ Modelo C4 - Nivel 2

🔄 Modelo C4 - Nivel 3 (Comenzamos hoy)

⏳ Modelo C4 - Nivel 4
---

# Fases

## Fase 0

Definición del proyecto.

Documentos

- 01-vision.md
- 02-alcance.md

---

## Fase 1

Análisis.

Documentos

- 03-requerimientos.md
- 04-casos-de-uso.md
- 05-consideraciones.md

---

## Fase 2

Diseño.

Documentos

- 06-arquitectura.md
- 07-modelo-de-datos.md
- 08-api.md
- 09-ui-ux.md
- 10-despliegue.md

---

## Fase 3

Desarrollo

Frontend

Backend

Base de datos

Documentos
- 11-bitacora.md
- 12-backlog.md

---

## Fase 4

Pruebas

---

## Fase 5

Despliegue

---

# Tecnologías

Frontend

Angular

Backend

NestJS

Base de datos

Por definir

Repositorio

Git + GitHub

Despliegue

Vercel

Backend

Por definir

---

# Objetivo de la primera versión

Crear una experiencia completamente funcional para una única persona.

---

# Versiones

v0.1 Planeación

v0.2 Análisis

v0.3 Diseño

v0.4 Desarrollo

v0.5 Beta

v1.0 Primera entrega

=====================================================================================
# 01-vision.md
=====================================================================================
# Visión del Proyecto

## Descripción

El proyecto consiste en una plataforma que permite crear y compartir experiencias digitales personalizadas mediante un código QR.

Cada experiencia reúne diferentes tipos de contenido en un único lugar, permitiendo entregar un detalle organizado, interactivo y memorable.

El objetivo es que el destinatario descubra cada elemento de forma natural, convirtiendo el regalo en una experiencia más que en un simple conjunto de archivos digitales.

---

# Problema

Actualmente los detalles digitales suelen entregarse de forma independiente, por ejemplo mediante un video, una tarjeta digital o un enlace.

Esto hace que la experiencia se pierda y que el contenido no tenga una estructura que acompañe al usuario.

---

# Solución

Crear una plataforma que centralice todos esos elementos dentro de una única experiencia digital accesible mediante un código QR.

---

# Público Objetivo

Personas que desean dedicar tiempo y creatividad para entregar un detalle digital significativo a alguien especial.

---

# Objetivo

Desarrollar una plataforma capaz de crear experiencias digitales personalizadas mediante una interfaz sencilla, elegante e interactiva.

---

# Visión a Futuro

Aunque la primera versión estará orientada a una única experiencia creada por el desarrollador, la arquitectura permitirá que en futuras versiones cualquier usuario pueda crear sus propias experiencias desde la plataforma.

=====================================================================================
# 02-alcance.md
=====================================================================================
# Alcance del Proyecto

## Alcance del MVP

La primera versión permitirá:

- Página Home de presentación.
- Página de configuración para el desarrollador.
- Generación de una experiencia digital personalizada.
- Acceso mediante un código QR.
- Menú principal con cuatro experiencias:
  - Carta manuscrita.
  - Video personalizado.
  - Reconocimiento.
  - Cápsula del tiempo.
- Mensajes personalizados antes de acceder a cada experiencia.
- Compartir individualmente cada experiencia.
- Sistema de desbloqueo para la cápsula del tiempo mediante una condición definida por el creador.
- Notificación al creador mediante un mensaje predefinido de WhatsApp.
- Despliegue público.

---

# Fuera del Alcance

No formarán parte de esta versión:

- Registro de usuarios.
- Inicio de sesión.
- Administración de usuarios.
- Plataforma multiusuario.
- API oficial de WhatsApp.
- Panel administrativo para clientes.

---

# Restricciones

- El sistema estará orientado a una única experiencia.
- La configuración será realizada únicamente por el desarrollador.
- La aplicación deberá ser responsive.
- El acceso principal será mediante un código QR.

---

# Entrega Final

La primera versión deberá encontrarse completamente desplegada y funcional, lista para ser utilizada por la persona que recibirá el detalle.

=====================================================================================
# 03-requerimientos.md
=====================================================================================
# Requerimientos

## Introducción

Este documento describe los requerimientos funcionales y no funcionales correspondientes a la primera versión (MVP) del proyecto.

Su objetivo es definir las funcionalidades que deberá implementar el sistema y servir como guía durante el desarrollo.

Todos los requerimientos aquí descritos pertenecen exclusivamente al alcance definido para la versión 1.0.

---

# Actores

## Remitente

Es la persona encargada de configurar y preparar la experiencia digital.

Responsabilidades:

- Crear la experiencia.
- Configurar la información general.
- Cargar archivos multimedia.
- Definir mensajes personalizados.
- Configurar la cápsula del tiempo.
- Generar el código QR.
- Crear reto.
- Editar reto.
- Eliminar reto.
---

## Destinatario

Es la persona que recibe el detalle digital.

Responsabilidades:

- Escanear el código QR.
- Navegar por la experiencia.
- Visualizar el contenido.
- Compartir los detalles.
- Intentar acceder a la cápsula del tiempo.
- Aceptar reto.
- Enviar respuesta del reto.
- Desbloquear contenido mediante reto.

---

# Requerimientos Funcionales

## RF-01 Página Home

El sistema deberá ofrecer una página principal que presente la plataforma y su propósito.

---

## RF-02 Configuración

El sistema deberá permitir configurar una experiencia digital personalizada.

Incluye:

- Información general de la experiencia.
- Información del remitente.
- Información del destinatario.
- Configuración de contenidos.
- Gestión de archivos asociados a cada contenido.
- Configuración de mensajes.
- Configuración de desafíos.
- Configuración de retos.
- Configuración de las condiciones de desbloqueo.
- Número de WhatsApp del remitente.

---

## RF-03 Código QR

El sistema deberá generar un código QR que permita acceder directamente a la experiencia.

---

## RF-04 Experiencia Digital

El sistema deberá mostrar una experiencia organizada mediante un menú principal.

---

## RF-05 Carta

El sistema deberá permitir visualizar una carta manuscrita digitalizada.

---

## RF-06 Video

El sistema deberá reproducir un video personalizado.

---

## RF-07 Reconocimiento

El sistema deberá mostrar un reconocimiento personalizado.

---

## RF-08 Cápsula del Tiempo

El sistema deberá controlar el acceso a la cápsula del tiempo mediante una condición definida por el creador.

Si la condición no ha sido aceptada, el contenido permanecerá bloqueado.

---

## RF-09 Compartir

El sistema deberá permitir compartir individualmente cada contenido compatible.

Ejemplos:

- Carta.
- Video.
- Reconocimiento.

---

## RF-10 Notificacion
El sistema deberá notificar al remitente cuando el destinatario acepte un reto.

---
## RF-11 Gestión de Archivos

El sistema deberá permitir gestionar los archivos asociados a cada contenido.

La gestión incluirá:

- Agregar archivos.
- Reemplazar archivos.
- Eliminar archivos.
- Ordenar archivos.
- Validar la cantidad máxima permitida según el tipo de archivo.
- Validar los tipos de archivo permitidos.

# Requerimientos No Funcionales

## RNF-01

La aplicación deberá ser responsive.

---

## RNF-02

La interfaz deberá ser sencilla, moderna y fácil de utilizar.

---

## RNF-03

El acceso principal será mediante un código QR.

---

## RNF-04

La aplicación deberá funcionar correctamente en los navegadores modernos.

---

## RNF-05

Los archivos multimedia deberán cargarse de forma rápida y estable.

---

## RNF-06

La experiencia deberá mantener una navegación fluida entre sus diferentes secciones.

---

## Reglas Generales

- El sistema estará orientado a una única experiencia digital.
- Solo existirá un remitente para la experiencia.
- No existirá autenticación.
- No existirá administración de usuarios.
- La configuración será realizada únicamente por el creador.

---

## Criterios de Aceptación

El proyecto se considerará terminado cuando:

- Todos los requerimientos funcionales estén implementados.
- La experiencia pueda configurarse correctamente.
- El código QR permita acceder al contenido.
- La cápsula del tiempo funcione según la condición establecida.
- La aplicación esté desplegada y completamente funcional.

=====================================================================================
# 04-casos-de-uso.md
=====================================================================================
# Casos de Uso

## Introducción

Este documento describe las principales interacciones entre los actores y el sistema para la primera versión del proyecto.

---

# Actores

- Creador
- Destinatario

---

# Casos de Uso

## CU-01 Crear experiencia

Actor

- Creador

Descripción

Crear una nueva experiencia digital.

---

## CU-02 Configurar información general

Actor

- Remitente

Descripción

Registrar la información principal del remitente, destinatario y de la experiencia.

---

## CU-03 Cargar carta

Actor

- Creador

Descripción

Subir la carta manuscrita digitalizada.

---

## CU-04 Cargar video

Actor

- Creador

Descripción

Subir el video personalizado.

---

## CU-05 Crear reconocimiento

Actor

- Creador

Descripción

Registrar el reconocimiento que será mostrado al destinatario.

---

## CU-06 Configurar cápsula del tiempo

Actor

- Creador

Descripción

Definir el contenido, la condición y el comportamiento de la cápsula del tiempo.

---

## CU-07 Generar código QR

Actor

- Creador

Descripción

Generar el código QR que permitirá acceder a la experiencia.

---

## CU-08 Escanear código QR

Actor

- Destinatario

Descripción

Acceder a la experiencia mediante el código QR.

---

## CU-09 Navegar por la experiencia

Actor

- Destinatario

Descripción

Recorrer las diferentes secciones disponibles.

---

## CU-10 Visualizar carta

Actor

- Destinatario

Descripción

Visualizar la carta manuscrita.

---

## CU-11 Reproducir video

Actor

- Destinatario

Descripción

Visualizar el video personalizado.

---

## CU-12 Visualizar reconocimiento

Actor

- Destinatario

Descripción

Consultar el reconocimiento.

---

## CU-13 Intentar abrir la cápsula del tiempo

Actor

- Destinatario

Descripción

Solicitar el acceso al contenido bloqueado.

---

## CU-14 Aceptar condición

Actor

- Destinatario

Descripción

Aceptar la condición definida por el creador para continuar con el proceso de desbloqueo.

---

## CU-15 Notificar al creador

Actor

- Sistema

Descripción

Cuando un reto es aceptado por el destinatario, se ejecuta el evento para enviar la
notificación al remitente.

Evento

↓

Componente Notificaciones

↓

Canal de entrega

---

## CU-16 Compartir contenido

Actor

- Destinatario

Descripción

Compartir un contenido específico mediante las opciones disponibles.

---

## CU-17 Finalizar experiencia

Actor

- Destinatario

Descripción

Concluir el recorrido por la experiencia digital.

## CU-18 Gestionar archivos de un contenido

Actor

- Remitente

Descripción

Administrar los archivos asociados a un contenido, permitiendo agregarlos, reemplazarlos, eliminarlos y definir su orden de visualización.

## CU-19 Crear mensaje

Actor

- Remitente

Descripción

Crear un mensaje personalizado asociado a un contenido.

---

## CU-20 Editar mensaje

Actor

- Remitente

Descripción

Modificar el mensaje asociado a un contenido.

---

## CU-21 Eliminar mensaje

Actor

- Remitente

Descripción

Eliminar el mensaje asociado a un contenido.

## CU-22 Crear desafío

Actor

- Remitente

Descripción

Crear un desafío asociado a un contenido.

---

## CU-23 Editar desafío

Actor

- Remitente

Descripción

Modificar la configuración de un desafío.

---

## CU-24 Eliminar desafío

Actor

- Remitente

Descripción

Eliminar un desafío de un contenido.

---

## CU-25 Administrar preguntas

Actor

- Remitente

Descripción

Agregar, editar, eliminar y ordenar las preguntas pertenecientes a un desafío.

---

## CU-26 Administrar opciones

Actor

- Remitente

Descripción

Agregar, editar, eliminar y ordenar las opciones pertenecientes a una pregunta.

---

## CU-27 Resolver desafío

Actor

- Destinatario

Descripción

Responder las preguntas de un desafío para desbloquear el contenido asociado.

## CU-28 Crear reto

Actor

- Remitente

Descripción

Crear un reto asociado a un contenido.

---

## CU-29 Editar reto

Actor

- Remitente

Descripción

Modificar la configuración de un reto.

---

## CU-30 Eliminar reto

Actor

- Remitente

Descripción

Eliminar un reto asociado a un contenido.

---

## CU-31 Resolver reto

Actor

- Destinatario

Descripción

Realizar la acción requerida por el reto para continuar con el proceso definido por el remitente.

=====================================================================================
# 05-consideraciones.md
=====================================================================================
# Consideraciones del Proyecto

## Introducción

Este documento reúne las reglas de negocio, riesgos, supuestos y restricciones que aplican a la primera versión (MVP) del proyecto.

Su objetivo es establecer las condiciones bajo las cuales será diseñado y desarrollado el sistema.

---

# Reglas de Negocio

## RN-01

Cada experiencia digital será creada por un único creador.

---

## RN-02

Cada experiencia estará destinada a un único destinatario.

---

## RN-03

Cada experiencia contará con un único código QR de acceso.

---

## RN-04

La experiencia estará compuesta por cuatro secciones principales:

- Carta.
- Video personalizado.
- Reconocimiento.
- Cápsula del tiempo.

---

## RN-05

Cada sección podrá mostrar un mensaje introductorio personalizado antes de visualizar el contenido.

---

## RN-06

La cápsula del tiempo permanecerá bloqueada hasta que el destinatario acepte la condición definida por el creador.

---

## RN-07

Una vez aceptada el reto, el sistema permitirá generar una notificación push al remitente.

---

## RN-08

Cada elemento compatible podrá compartirse individualmente.

---

## RN-09

Toda la configuración de una experiencia será administrada mediante las funcionalidades previstas por el sistema.

---

## RN-10

Todo Contenido constituirá una unidad funcional independiente dentro de una Experiencia.

Su composición dependerá de su configuración y podrá incluir archivos, mensajes, desafíos y retos.

---

## RN-11

Todo Contenido podrá tener cero o más archivos asociados, dependiendo de su configuración.

---

## RN-12

Todo Contenido podrá incluir un mensaje personalizado que acompañe o introduzca dicho contenido.

---

## RN-13

Todo Contenido podrá incluir un desafío y/o un reto opcional para controlar el acceso o la interacción definida por el remitente.

---

## RN-14

Los mensajes podrán pertenecer a la Experiencia o a un Contenido, dependiendo del momento en que deban mostrarse.

---

## RN-15

Cada Experiencia deberá contar con un identificador único (slug) utilizado para construir la URL pública de acceso.

## RN-16

Todo Contenido podrá estar compuesto por una colección de Archivos.

La cantidad de archivos dependerá del tipo y de la configuración del contenido.

## RN-16
Un Content representa una unidad de contenido dentro de una experiencia. Debe contener al menos un regalo digital (Message o uno o varios File) y puede incorporar mecanismos de desbloqueo mediante un Task, un Challenge o ambos simultáneamente.

# Riesgos

## RG-01

El destinatario podría no aceptar la condición para desbloquear la cápsula del tiempo.

---

## RG-02

El código QR podría quedar inaccesible si la aplicación deja de estar desplegada.

---

## RG-03

Los archivos multimedia podrían aumentar considerablemente el tiempo de carga.

---

## RG-04

El comportamiento para compartir contenido puede variar según el navegador o el sistema operativo.

---

## RG-05

Cambios futuros en WhatsApp podrían afectar el funcionamiento del enlace con mensaje predefinido.

---

# Supuestos

## SP-01

El destinatario contará con un dispositivo móvil con acceso a Internet.

---

## SP-02

El destinatario dispondrá de una aplicación capaz de leer códigos QR.

---

## SP-03

El creador tendrá preparados previamente todos los archivos necesarios.

---

## SP-04

El despliegue de la aplicación estará disponible durante el tiempo que la experiencia deba utilizarse.

---

# Restricciones

## RS-01

No existirá autenticación.

---

## RS-02

No existirá administración de usuarios.

---

## RS-03

La configuración será realizada únicamente por el creador.

---

## RS-04

La aplicación deberá funcionar correctamente tanto en dispositivos móviles como en computadoras.

---

## RS-05

La primera versión será desarrollada utilizando Angular y NestJS.

---

## RS-06

El despliegue deberá realizarse utilizando servicios compatibles con el stack tecnológico seleccionado.

## RS-07

La primera versión utilizará un único archivo para los contenidos Carta, Video y Reconocimiento.

La arquitectura deberá permitir múltiples archivos para futuras versiones.

=====================================================================================
# 06-arquitectura.md
=====================================================================================
# Arquitectura

## Introducción

Este documento describe la arquitectura conceptual de la primera versión del proyecto.

Su objetivo es definir los componentes principales del dominio, las relaciones entre ellos y la organización general del sistema, sirviendo como base para el modelo de datos, la API y el desarrollo de la aplicación.

Las decisiones descritas en este documento son independientes de la tecnología utilizada para su implementación.

## Dominio del Sistema

El sistema se basa en la creación y presentación de experiencias digitales personalizadas.

Una Experiencia representa el recorrido diseñado por el remitente para transmitir emociones mediante uno o varios contenidos dirigidos a un único destinatario.

Cada Contenido constituye un elemento principal de la experiencia y puede incorporar mensajes personalizados y, opcionalmente, un desafío que permita controlar el acceso al mismo.

El Estado permite conocer el ciclo de vida de la experiencia, mientras que el Código QR actúa como el puente físico-digital que facilita el acceso mediante una URL única.

Cada Contenido estará compuesto por una colección de Archivos.

En la primera versión únicamente se utilizará un archivo para los tipos Carta, Video y Reconocimiento.

La arquitectura permitirá múltiples archivos para soportar futuros tipos de contenido, como galerías o álbumes multimedia.


## Diccionario del Dominio
### Experiencia

Representa el recorrido completo preparado por el remitente para el destinatario.

Contiene toda la información necesaria para presentar la experiencia digital.

Información conceptual:

- Nombre
- Slug
- Descripción
- Remitente
- Destinatario
- Fecha del evento
- Fecha de creación
- Estado
- Contenidos
- Mensajes generales

### Contenido

Representa un elemento principal de la experiencia.

Cada contenido es independiente y puede corresponder a diferentes tipos de regalo.

Información conceptual:

Contenido
│
├── Nombre
├── Mensaje (Opcional)
├── Archivos (0..N)
├── Desafío (0..1)
└── Reto
└── Orden

### Archivos

Representa un recurso multimedia asociado a un Contenido.

Cada Contenido podrá estar compuesto por uno o varios Archivos, dependiendo del tipo de contenido.

Información conceptual:

- Nombre
- Tipo
- Formato
- Tamaño
- Ruta
- Orden

### Mensaje

Representa un texto personalizado utilizado para acompañar una experiencia o introducir un contenido específico.

Información conceptual:

- Título
- Texto
- Tipo

### Desafío

Representa una dinámica opcional diseñada por el remitente para controlar el acceso a un contenido.

Puede consistir en preguntas, condiciones u otras mecánicas de interacción.

Información conceptual:

- Tipo
- Descripción
- Preguntas
- Condición

### Pregunta

Representa una prueba individual dentro de un desafío.

Información conceptual:

- Enunciado
- Orden
- Opciones

### Opción

Representa una posible respuesta para una pregunta.

Información conceptual:

- Texto
- Correcta

### Estado

Representa la situación actual de una experiencia durante su ciclo de vida.

Estados previstos para la primera versión:

- Borrador
- Listo
- Abierto
- Finalizado

### Reto

Representa una actividad opcional propuesta por el remitente para que el destinatario acepte realizar una acción definida fuera del sistema.

La aceptación del reto constituye uno de los mecanismos disponibles para desbloquear el contenido asociado.

Información conceptual:

- Contexto
- Estado
- Fecha de aceptación
- Hora de aceptación

### Notificación

Representa un aviso generado por el sistema como consecuencia de un evento del dominio, cuya finalidad es informar al remitente sobre acciones relevantes realizadas por el destinatario.

Información conceptual:

- Evento origen
- Canal
- Estado
- Fecha
- Hora

---

### Relaciones del Dominio

Las siguientes relaciones describen cómo interactúan conceptualmente las entidades del dominio. Estas relaciones representan reglas de negocio y no corresponden al modelo de datos ni a la implementación técnica.

## Decisiones Arquitectónicas

Esta sección documenta las decisiones estructurales más importantes tomadas durante el diseño del sistema.

Cada decisión representa un acuerdo de arquitectura y servirá como referencia durante el desarrollo para mantener la consistencia del proyecto.

#### Experiencia → Participante

Relación

Una experiencia incluye uno o varios participantes.

Cardinalidad conceptual

- Una experiencia incluye exactamente un remitente y un destinatario.
- Un participante pertenece a una única experiencia.

#### Experiencia → Contenido

Relación

Una experiencia contiene uno o varios contenidos.

Cardinalidad conceptual

- Una experiencia puede contener uno o varios contenidos.
- Todo contenido pertenece a una única experiencia.

#### Contenido → Mensaje

Relación

Un contenido puede tener un mensaje asociado.

Cardinalidad conceptual

- Un contenido puede contener cero o un mensaje.
- Todo mensaje pertenece a un único contenido.

#### Contenido → Archivo

Relación

Un contenido puede incluir archivos.

Cardinalidad conceptual

- Un contenido puede contener cero o varios archivos.
- Todo archivo pertenece a un único contenido.

#### Contenido → Desafío

Relación

Un contenido puede incorporar un desafío para desbloquear su visualización.

Cardinalidad conceptual

- Un contenido puede contener cero o un desafío.
- Todo desafío pertenece a un único contenido.

#### Desafío → Pregunta

Relación

Un desafío está compuesto por preguntas.

Cardinalidad conceptual

- Un desafío contiene una o varias preguntas.
- Toda pregunta pertenece a un único desafío.

#### Pregunta → Opción

Relación

Una pregunta está compuesta por opciones de respuesta.

Cardinalidad conceptual

- Una pregunta contiene dos o más opciones.
- Toda opción pertenece a una única pregunta.

#### Contenido → Reto

Relación

Un contenido puede incorporar un reto como condición para desbloquear su visualización.

Cardinalidad conceptual

- Un contenido puede contener cero o un reto.
- Todo reto pertenece a un único contenido.

#### Participante → Notificación

Relación

El remitente recibe notificaciones generadas por eventos relevantes de la experiencia.

Cardinalidad conceptual

- Un participante puede recibir cero o varias notificaciones.
- Toda notificación pertenece a un único participante.

#### Observaciones
Las relaciones descritas representan únicamente el dominio del negocio.
La cardinalidad expresa reglas conceptuales y no restricciones de base de datos.
Las dependencias entre componentes se documentan en el Modelo C4 y no forman parte de esta sección.
Los eventos del dominio (como Reto aceptado o Experiencia completada) generan comportamientos entre componentes, pero no constituyen relaciones permanentes entre entidades.

---

### DA-001: Un Contenido estará compuesto por una colección de Archivos.

Cada Contenido podrá estar asociado a uno o varios Archivos.

En la primera versión, los contenidos de tipo Carta, Video y Reconocimiento utilizarán un único archivo, mientras que la arquitectura permitirá soportar múltiples archivos para futuras versiones, como galerías de imágenes, álbumes multimedia u otros tipos de contenido.

---

### DA-002: El comportamiento de un Desafío dependerá de su tipo.

El sistema soportará diferentes tipos de desafío.

Para la primera versión se contemplan:

- Preguntas.
- Condición.

Cada tipo determinará la interacción disponible para el destinatario.

---

### DA-003: El Código QR no forma parte del dominio del negocio.

El Código QR será únicamente una representación gráfica de la URL pública de una Experiencia.

El acceso al sistema estará determinado por la URL y no por la imagen del código QR.

---

### DA-004: La URL pública utilizará un slug único.

Cada Experiencia dispondrá de un identificador único (slug), utilizado para construir la URL pública.

Este identificador será el elemento utilizado para acceder a la experiencia desde cualquier dispositivo.

---

### DA-005: La arquitectura estará orientada al concepto de Contenido.

Las funcionalidades del sistema no estarán diseñadas específicamente para cartas, videos o reconocimientos.

Todos ellos serán tratados como tipos de Contenido, compartiendo una misma estructura y comportamiento común.

---

### DA-006: El modelo del dominio priorizará la composición sobre la especialización.

Las funcionalidades comunes se implementarán mediante composición de entidades (Contenido, Archivo, Mensaje y Desafío), evitando crear estructuras específicas para cada tipo de contenido.

---

### DA-007: Solo existirán entidades que representen conceptos reales del negocio.

No se crearán entidades únicamente por conveniencia técnica.

Cada entidad deberá representar un concepto del dominio con responsabilidad propia y aportar valor al modelo conceptual del sistema.

### DA-008: La aplicación cliente estará organizada mediante módulos funcionales.

La interfaz de usuario será desarrollada como un único proyecto Angular.

Su organización interna estará basada en módulos funcionales (Feature Modules), manteniendo una separación clara de responsabilidades y favoreciendo la escalabilidad del sistema.

Esta decisión evita la fragmentación en múltiples aplicaciones cliente durante la primera versión del proyecto, sin impedir una futura separación si los requerimientos lo justifican.

### DA-009: Las experiencias no serán eliminadas físicamente de la base de datos.

La eliminación realizada por el remitente corresponderá a una eliminación lógica, modificando el estado o indicador de visibilidad de la experiencia.

Esto permitirá conservar la integridad de la información y evitar enlaces públicos inválidos.

### DA-010: El sistema no modelará entidades específicas como Carta, Video, Galería o Reconocimiento.

Todos ellos serán representados mediante la entidad Contenido, la cual podrá componerse de un mensaje opcional, cero o más archivos y un desafío opcional.

Esta decisión permite extender el sistema sin modificar el modelo del dominio.

### DA-011: 
- Tipos de archivo permitidos: JPG, JPEG, PNG, WEBP, MP4, WEBM, MOV, MP3, WAV y PDF.
### DA-012:
- El tamaño máximo permitido será configurable por tipo de archivo.
### DA-013:
- Cada contenido podrá almacenar hasta 20 imágenes, 5 videos, 5 documentos PDF y 5 archivos de audio.
### DA-014:
- Al reemplazar un archivo, el anterior será eliminado del almacenamiento.
### DA-015:
- Los archivos se almacenarán con un nombre físico generado (UUID), conservando el nombre original como metadato.
### DA-016:
- La generación de miniaturas será responsabilidad del proveedor de almacenamiento (Cloudinary).
### DA-017:
- Los archivos físicos se almacenarán en Cloudinary y únicamente sus metadatos serán persistidos en PostgreSQL.
### DA-018:
- La entidad Archivo contendrá la referencia (contenido_id) hacia el Contenido al que pertenece.
### DA-019:
- Los archivos asociados a un contenido podrán ordenarse manualmente por el remitente mediante la interfaz de usuario.

### DA-020: Las preguntas no distinguirán entre modalidades como opción múltiple, verdadero/falso o similares.

- Todas las preguntas estarán compuestas por un enunciado y un conjunto de opciones, de las cuales únicamente una será considerada correcta.

- La representación visual será responsabilidad de la interfaz de usuario.

### DA-021: 
- Los retos y los desafíos representan mecanismos distintos de desbloqueo y serán modelados como componentes independientes.

### DA-022: 
La aceptación de un reto será validada por el sistema.

Una vez registrada la aceptación, el componente Retos generará el evento "Reto aceptado".

La notificación al remitente será responsabilidad del componente Notificaciones.

### DA-023:
- El componente Contenido podrá asociar simultáneamente un desafío y un reto, permitiendo que el remitente configure diferentes mecanismos de acceso anticipado al contenido.


└── Arquitectura General
# Modelo C4

El proyecto será documentado utilizando el modelo C4, con el objetivo de representar la arquitectura del sistema desde diferentes niveles de abstracción.

Cada nivel permitirá comprender el sistema desde una perspectiva distinta, comenzando por el contexto general y finalizando con la estructura interna de los componentes.

El modelo C4 estará compuesto por los siguientes niveles:

- Nivel 1: Contexto
- Nivel 2: Contenedores
- Nivel 3: Componentes
- Nivel 4: Código (Referencia)

## Nivel 1 - Contexto

El sistema permite que un remitente configure una experiencia digital personalizada destinada a un único destinatario.

El remitente administra toda la configuración de la experiencia, mientras que el destinatario accede mediante un enlace o código QR para recorrer los contenidos preparados.

En esta primera versión únicamente intervienen dos actores principales:

- Remitente.
- Destinatario.

                Remitente
                     │
                     │ Configura
                     ▼
        ┌────────────────────────┐
        │                        │
        │   Sistema de Regalos   │
        │      Digitales         │
        │                        │
        └────────────────────────┘
                     ▲
                     │
                     │ Visualiza
                     │
                Destinatario


## Nivel 2 - Contenedores

### Objetivo

Mostrar la división del sistema en aplicaciones y servicios principales, así como la forma en que se comunican entre sí.
                    API REST

        ┌─────────────────────────────┐
        │        Acceso Público       │
        └─────────────────────────────┘
                 │
                 ▼
        ┌─────────────────────────────┐
        │        Experiencias         │
        ├─────────────────────────────┤
        │ Participantes               │
        │ Contenidos                  │
        │ Mensajes                    │
        │ Archivos                    │
        │ Desafíos                    │
        │ Retos                       │
        └─────────────────────────────┘
                 │
                 ▼
        ┌─────────────────────────────┐
        │      Notificaciones         │
        └─────────────────────────────┘
                 │
                 ▼
      Servicios externos (Push, etc.)
---

### Descripción

La primera versión estará compuesta por cuatro contenedores principales:

- Aplicación Web (Angular).
- API REST (NestJS).
- Base de Datos (PostgreSQL).
- Almacenamiento de Archivos.

Cada contenedor tendrá una responsabilidad claramente definida y se comunicará únicamente mediante interfaces establecidas.

---

### Elementos
                   Destinatario
                         │
                         ▼
                Acceso Público
                         │
      ┌──────────────────┼──────────────────┐
      ▼                  ▼                  ▼
 Experiencias      Contenidos        Participantes
                         │
      ┌──────────────────┼──────────────────┐
      ▼                  ▼                  ▼
 Mensajes          Archivos          Desafíos
                                          │
                                          ▼
                                       Retos
                                          │
                                          ▼
                                  Notificaciones
                                          │
                                          ▼
                               Servicios de entrega

#### Aplicación Web (Angular)

Responsabilidad

Proporcionar la interfaz gráfica para el creador y el destinatario.

Funciones principales

- Configuración de experiencias.
- Administración de contenidos.
- Visualización pública.
- Gestión de desafíos.
- Compartir contenidos.

---

#### API REST (NestJS)

Responsabilidad

Centralizar toda la lógica de negocio del sistema.

Funciones principales

- Gestión de experiencias.
- Gestión de contenidos.
- Gestión de archivos.
- Gestión de mensajes.
- Gestión de desafíos.
- Gestión de Retos.
- Generación de enlaces.
- Generación de códigos QR.
- Notificaciones.
- Control de estados.

---

#### Base de Datos (PostgreSQL)

Responsabilidad

Persistir toda la información del sistema.

Información almacenada

- Experiencias.
- Participantes.
- Contenidos.
- Archivos.
- Mensajes.
- Desafíos.
- Estados.
- Retos.

---

#### Almacenamiento de Archivos

Responsabilidad

Almacenar todos los recursos multimedia asociados a los contenidos.

Archivos soportados

- Imágenes.
- Videos.
- Documentos PDF.
- Audio (futuras versiones).

---

### Relaciones

               Angular
                  │
                  ▼
               consume
                  │
                  ▼
               API REST
                  │
                  ▼
               consulta
                  │
                  ▼
               PostgreSQL
                  │
                  ▼
               referencia
                  │
                  ▼
               Archivos

---

### Diagrama

### Diagrama — Modelo C4 Nivel 2 (Contenedores)
---
```mermaid
flowchart LR

%%========================
%% Actores
%%========================
R([👤 Remitente])
D([👤 Destinatario])

%%========================
%% Límite del sistema
%%========================
subgraph SYS["Sistema de Experiencias Digitales"]

    WEB["🌐 Aplicación Web<br/>Angular"]

    API["⚙️ API REST<br/>NestJS"]

    DB[("🗄️ PostgreSQL")]

    STORAGE["📁 Almacenamiento<br/>de Archivos"]

    WEB -->|Consume API REST| API
    API -->|Lee / Escribe| DB
    API -->|Gestiona archivos| STORAGE

end

%%========================
%% Servicio externo
%%========================
CLOUD["☁️ Cloudinary<br/>(Proveedor de almacenamiento)"]

STORAGE -->|Almacena archivos físicos| CLOUD

%%========================
%% Actores
%%========================
R -->|Configura experiencias| WEB
D -->|Accede mediante URL / QR| WEB

%%========================
%% Estilos
%%========================
classDef actor fill:#FFF3CD,stroke:#C9A227,color:#000,stroke-width:2px;

classDef web fill:#D6EAF8,stroke:#2E86C1,color:#000,stroke-width:2px;

classDef api fill:#D5F5E3,stroke:#239B56,color:#000,stroke-width:2px;

classDef db fill:#FADBD8,stroke:#CB4335,color:#000,stroke-width:2px;

classDef storage fill:#FCF3CF,stroke:#B7950B,color:#000,stroke-width:2px;

classDef external fill:#F4ECF7,stroke:#8E44AD,color:#000,stroke-width:2px,stroke-dasharray: 6 4;

class R,D actor
class WEB web
class API api
class DB db
class STORAGE storage
class CLOUD external
```
---

```mermaid
flowchart TB

%% ==========================================================
%% Actores
%% ==========================================================

R["👤 Remitente"]
D["👤 Destinatario"]

%% ==========================================================
%% Sistema
%% ==========================================================

subgraph SYS["Sistema de Regalos Digitales"]

direction TB

WEB["Aplicación Web<br/><br/><b>Angular</b><hr/>• Panel del Remitente<br/>• Acceso Público del Destinatario"]

API["API REST<br/><br/><b>NestJS</b>"]

DB[("Base de Datos<br/><br/><b>PostgreSQL</b>")]

WEB -->|Consume API REST| API
API -->|Persiste información| DB

end

%% ==========================================================
%% Sistemas externos
%% ==========================================================

CLOUD["Sistema Externo<br/><br/><b>Cloudinary</b>"]

%% ==========================================================
%% Relaciones
%% ==========================================================

R -->|Configura experiencias| WEB
D -->|Visualiza experiencias| WEB

API -->|Gestiona archivos| CLOUD

%% ==========================================================
%% Estilos
%% ==========================================================

classDef actor fill:#D6EAF8,stroke:#2E86C1,stroke-width:2px,color:#000;
classDef container fill:#D5F5E3,stroke:#239B56,stroke-width:2px,color:#000;
classDef database fill:#FCF3CF,stroke:#B7950B,stroke-width:2px,color:#000;
classDef external fill:#EBEDEF,stroke:#5D6D7E,stroke-width:2px,color:#000;

class R,D actor;
class WEB,API container;
class DB database;
class CLOUD external;
```

---
```mermaid 
flowchart TB
    subgraph Leyenda[" "]
        direction LR
        ACTOR["👤 Actor"]:::actor
        CONTAINER["📦 Contenedor"]:::container
        DATABASE["🗄️ Base de Datos"]:::database
        EXTERNAL["☁️ Servicio Externo"]:::external
    end

    R["👤 Remitente"]
    D["👤 Destinatario"]

    subgraph SISTEMA["Sistema de Regalos Digitales"]
        subgraph WEB["📦 Aplicación Web (Angular)"]
            direction TB
            PANEL["Panel de Configuración"]
            PUBLICO["Acceso Público"]
        end

        API["📦 API REST (NestJS)"]
        DB["🗄️ Base de Datos (PostgreSQL)"]
    end

    CLOUD["☁️ Almacenamiento de Archivos (Cloudinary)"]

    R -->|"Configura"| PANEL
    D -->|"Visualiza"| PUBLICO

    PANEL -->|"consume"| API
    PUBLICO -->|"consume"| API

    API -->|"consulta"| DB
    API -->|"referencia"| CLOUD

    classDef actor fill:#D6EAF8,stroke:#2E86C1,stroke-width:2px,color:#000;
    classDef container fill:#D5F5E3,stroke:#239B56,stroke-width:2px,color:#000;
    classDef database fill:#FCF3CF,stroke:#B7950B,stroke-width:2px,color:#000;
    classDef external fill:#EBEDEF,stroke:#5D6D7E,stroke-width:2px,color:#000;

    class R,D actor;
    class WEB,PANEL,PUBLICO,API container;
    class DB database;
    class CLOUD external;
```
---
```mermaid
flowchart TB

%% ==========================================================
%% Actores
%% ==========================================================

R["👤 Remitente"]
D["👤 Destinatario"]

%% ==========================================================
%% Sistema
%% ==========================================================

subgraph SYS["Sistema de Regalos Digitales"]

direction TB

WEB["Aplicación Web<br/><br/><b>Angular</b><hr/>• Panel del Remitente<br/>• Acceso Público del Destinatario"]

API["API REST<br/><br/><b>NestJS</b><hr/>• Gestión de experiencias, contenidos, archivos, mensajes, desafíos, retos<br/>• Generación de enlaces y códigos QR<br/>• Notificaciones<br/>• Control de estados"]

DB[("Base de Datos<br/><br/><b>PostgreSQL</b><hr/>• Experiencias, participantes, contenidos<br/>• Archivos (metadatos), mensajes, desafíos, retos, estados")]

WEB -->|Consume API REST| API
API -->|Persiste información| DB

end

%% ==========================================================
%% Sistemas externos
%% ==========================================================

CLOUD["Sistema Externo<br/><br/><b>Cloudinary</b><hr/>• Imágenes, videos, documentos PDF, audio"]

%% ==========================================================
%% Relaciones
%% ==========================================================

R -->|Configura experiencias| WEB
D -->|Visualiza experiencias| WEB

API -->|Gestiona archivos| CLOUD

%% ==========================================================
%% Estilos
%% ==========================================================

classDef actor fill:#D6EAF8,stroke:#2E86C1,stroke-width:2px,color:#000;
classDef container fill:#D5F5E3,stroke:#239B56,stroke-width:2px,color:#000;
classDef database fill:#FCF3CF,stroke:#B7950B,stroke-width:2px,color:#000;
classDef external fill:#EBEDEF,stroke:#5D6D7E,stroke-width:2px,color:#000;

class R,D actor;
class WEB,API container;
class DB database;
class CLOUD external;
```
---


### Observaciones

La Aplicación Web será un único proyecto Angular organizado mediante módulos funcionales.

La API será desarrollada utilizando NestJS siguiendo una arquitectura modular.

El almacenamiento de archivos permanecerá desacoplado de la lógica del negocio, permitiendo sustituir el proveedor de almacenamiento sin afectar el resto del sistema.

                 Remitente
                      │
                      ▼
             Angular (Panel)
                      │
                      ▼
               NestJS API
               │         │
               ▼         ▼
          PostgreSQL   Archivos

                      ▲

                 Destinatario

                      │

                 Angular (Público)

## Nivel 3 - Componentes

### Objetivo

Describir la organización interna de la API mediante componentes funcionales basados en el dominio del negocio.
Un componente del C4 Nivel 3 representa una unidad de responsabilidad dentro de un contenedor.

En nuestro caso, el contenedor es la API REST (NestJS).

Por eso vamos a describir qué hace el componente, qué administra y con quién se comunica.
---
- Experiencias
- Participantes
- Contenidos
- Archivos
- Mensajes
- Desafíos
- Retos
- Acceso Público
- Notificaciones

### Componentes

### Componente: Experiencias

#### Objetivo

Administrar el ciclo de vida de una experiencia digital y coordinar los componentes que la conforman.

---

#### Responsabilidad

Gestionar la creación, configuración, publicación, consulta y administración de las experiencias del sistema.

La experiencia representa el elemento principal del dominio y actúa como punto de integración de los demás componentes.

---

#### Casos de uso

- Crear experiencia.
- Editar experiencia.
- Eliminar experiencia (lógica).
- Duplicar experiencia.
- Listar experiencias.
- Obtener experiencia.
- Publicar experiencia.
- Vista previa.

---

#### Entidades

- Experiencia
- Estado

---

#### Depende de

- Participantes
- Contenidos

---

#### Es utilizado por

- Acceso Público
- Notificaciones (consume eventos)

---

#### Eventos

Produce:

- Experiencia creada.
- Experiencia actualizada.
- Experiencia publicada.
- Experiencia desactivada.
- Experiencia completada (por el destinatario)
- Estado actualizado.

Consume:

- Apertura registrada.

---

#### Reglas

- Toda experiencia deberá tener un único remitente.
- Toda experiencia deberá tener un único destinatario.
- Toda experiencia deberá contener al menos un contenido antes de ser publicada.
- El slug público deberá ser único.
- Una experiencia publicada no podrá modificar su slug.
- La eliminación realizada por el remitente será lógica.
- El estado de la experiencia será administrado únicamente por este componente.

---

#### Observaciones

Este componente constituye el Aggregate Root del dominio y coordina la interacción con los componentes Participantes y Contenidos.

---

### Componente: Participantes

#### Objetivo

Administrar la información del remitente y del destinatario asociada a una experiencia.

---

#### Responsabilidad

Gestionar los datos personales de los participantes de una experiencia y mantener su relación con la experiencia.

---

#### Casos de uso

- Configurar remitente.
- Editar remitente.
- Configurar destinatario.
- Editar destinatario.

---

#### Entidades

- Remitente
- Destinatario

---

#### Depende de

- Experiencias

---

#### Es utilizado por

- Experiencias
- Acceso Público

---

#### Eventos

Produce:

- Remitente actualizado.
- Destinatario actualizado.

---

#### Reglas

- Toda experiencia deberá tener un único remitente.
- Toda experiencia deberá tener un único destinatario.
- El destinatario podrá no tener correo electrónico.
- El teléfono será opcional.
- La fecha de cumpleaños almacenará únicamente día y mes.

---

#### Observaciones

La arquitectura permitirá evolucionar en futuras versiones hacia una relación de un remitente con múltiples destinatarios sin modificar el resto de los componentes.

---

### Componente: Contenidos

#### Objetivo

Administrar los contenidos que conforman una experiencia digital.

---

#### Responsabilidad

Gestionar la creación, organización y configuración de los contenidos pertenecientes a una experiencia.

Cada contenido representa una unidad de información independiente dentro de la experiencia.

---

#### Casos de uso

- Crear contenido.
- Editar contenido.
- Eliminar contenido.
- Ordenar contenidos.
- Ocultar contenido.

---

#### Entidades

- Contenido

---

#### Depende de

- Experiencias

---

#### Es utilizado por

- Archivos
- Mensajes
- Desafíos
- Acceso Público

---

#### Eventos

Produce:

- Contenido creado.
- Contenido actualizado.
- Contenido eliminado.
- Orden actualizado.

---

#### Reglas

- Toda experiencia deberá contener al menos un contenido antes de ser publicada.
- El remitente podrá crear múltiples contenidos.
- Cada contenido podrá tener un mensaje asociado (opcional).
- Cada contenido podrá contener cero o más archivos.
- Cada contenido podrá tener cero o un desafío.
- Cada contenido podrá tener cero o un reto.
- El orden de visualización será configurable por el remitente.
---

#### Observaciones

El componente Contenidos actúa como elemento de composición del dominio, integrando archivos, mensajes y desafíos sin asumir la responsabilidad de administrarlos.

---

### Componente: Archivos

#### Objetivo

Administrar los archivos asociados a los contenidos de una experiencia, garantizando su almacenamiento, validación y disponibilidad durante todo el ciclo de vida de la experiencia.

---

#### Responsabilidad

Gestionar la carga, reemplazo, eliminación, consulta y organización de los archivos pertenecientes a un contenido, sin conocer el propósito o significado del mismo.

---

#### Casos de uso

- Subir archivo.
- Obtener archivo.
- Reemplazar archivo.
- Eliminar archivo.
- Ordenar archivos.

---

#### Entidades

- Archivo

---

#### Depende de

- Contenidos

---

#### Es utilizado por

- Acceso Público

---

#### Eventos

Produce:

- Archivo cargado.
- Archivo reemplazado.
- Archivo eliminado.
- Orden de archivos actualizado.

---

#### Reglas

- Un contenido podrá contener cero o más archivos.
- Solo se permitirán archivos de tipo JPG, JPEG, PNG, WEBP, MP4, WEBM, MOV, MP3, WAV y PDF.
- El tamaño máximo permitido será configurable según el tipo de archivo.
- Un contenido podrá contener como máximo:
  - 20 imágenes.
  - 5 videos.
  - 5 documentos PDF.
  - 5 archivos de audio.
- Al reemplazar un archivo, el archivo anterior será eliminado del almacenamiento.
- Los archivos físicos serán almacenados en Cloudinary.
- La base de datos almacenará únicamente los metadatos del archivo.
- El nombre físico del archivo será generado automáticamente por el sistema para garantizar su unicidad.
- El remitente podrá modificar el orden de visualización de los archivos.

---

#### Observaciones

Cada archivo pertenecerá a un único contenido mediante la relación `Archivo → contenido_id`.

El orden de presentación será independiente del orden de almacenamiento físico y será administrado mediante el atributo `orden`.

La generación de miniaturas y transformaciones de imágenes será delegada al proveedor de almacenamiento (Cloudinary).

---

### Componente: Mensajes

#### Objetivo

Administrar los mensajes asociados a los contenidos.

---

#### Responsabilidad

Gestionar el texto que acompaña un contenido, proporcionando contexto, una dedicatoria, una reflexión o cualquier mensaje que el remitente desee transmitir antes de presentar el contenido.

---

#### Casos de uso

- Crear mensaje.
- Editar mensaje.
- Eliminar mensaje.

---

#### Entidades

- Mensaje

---

#### Depende de

- Contenidos

---

#### Es utilizado por

- Acceso Público

---

#### Eventos

Produce:

- Mensaje creado.
- Mensaje actualizado.
- Mensaje eliminado.

---

#### Reglas

- Un contenido podrá tener cero o un mensaje.
- El mensaje será opcional.
- El mensaje almacenará únicamente texto.
- Se permitirán saltos de línea y caracteres Unicode (incluyendo emojis).
- La longitud máxima será de 3000 caracteres.

---

#### Observaciones

El mensaje representa la introducción o contexto del contenido.

La presentación visual del mensaje será responsabilidad de la aplicación cliente.

Cuando un contenido no posea archivos asociados, la interfaz podrá utilizar el mensaje para generar automáticamente una tarjeta visual.

---

### Componente: Desafíos

#### Objetivo

Administrar los desafíos asociados a un contenido de una experiencia, permitiendo al remitente crear una dinámica interactiva que el destinatario deberá superar para desbloquear el contenido.

---

#### Responsabilidad

Gestionar la creación, configuración y validación de los desafíos, incluyendo sus preguntas, opciones de respuesta y reglas necesarias para determinar cuándo un desafío ha sido superado.

---

#### Casos de uso

- Crear desafío.
- Editar desafío.
- Eliminar desafío.
- Agregar preguntas.
- Editar preguntas.
- Eliminar preguntas.
- Agregar opciones.
- Editar opciones.
- Eliminar opciones.
- Resolver desafío.

---

#### Entidades

- Desafío
- Pregunta
- Opción

---

#### Depende de

- Contenidos

---

#### Es utilizado por

- Acceso Público

---

#### Eventos

Produce:

- Desafío creado.
- Desafío actualizado.
- Desafío eliminado.
- Pregunta agregada.
- Pregunta actualizada.
- Pregunta eliminada.
- Opción agregada.
- Opción actualizada.
- Opción eliminada.
- Desafío superado.

---

#### Reglas

- Un contenido podrá tener cero o un desafío.
- Todo desafío deberá contener al menos una pregunta.
- Toda pregunta deberá contener entre dos y cinco opciones.
- Cada pregunta tendrá una única respuesta correcta.
- Las preguntas serán respondidas de forma secuencial.
- El destinatario podrá intentar responder una pregunta las veces que sean necesarias hasta seleccionar la opción correcta.
- El sistema no revelará cuál era la respuesta correcta cuando el destinatario falle.
- El progreso del desafío se conservará mientras las respuestas sean correctas.
- El desafío será considerado superado únicamente cuando todas las preguntas hayan sido respondidas correctamente.
- Una vez superado el desafío, el contenido permanecerá desbloqueado para futuras visualizaciones.
- El orden de las preguntas será configurable por el remitente.
- El orden de las opciones será configurable por el remitente.
- Mientras exista un desafío deberá contener al menos una pregunta; no se permitirán desafíos vacíos.

---

#### Observaciones

El desafío constituye un mecanismo opcional de interacción dentro de un contenido.

Las preguntas no tendrán un tipo específico (opción múltiple, verdadero/falso, etc.). Todas estarán compuestas por un enunciado y un conjunto de opciones, de las cuales únicamente una será considerada correcta.

La representación visual del desafío, la barra de progreso y las animaciones serán responsabilidad de la aplicación cliente.

El desbloqueo del contenido será responsabilidad del componente Acceso Público una vez que el componente Desafíos confirme que el desafío fue superado.

---
### Componente: Retos
#### Objetivos
El componente Retos administra las actividades opcionales propuestas por el remitente y controla el proceso de aceptación por parte del destinatario, registrando dicha aceptación y permitiendo el desbloqueo del contenido asociado.

Destinatario
      │
      ▼
Visualiza reto
      │
      ▼
Aceptar / Cancelar
      │
      ├──────────────► Cancelar
      │                     │
      │                     ▼
      │             Regresar a la vista anterior
      │
      ▼
Registrar aceptación
      │
      ├── Actualizar estado
      ├── Registrar fecha y hora
      ├── Desbloquear contenido
      └── Generar evento
              "Reto aceptado"
                     │
                     ▼
            Componente Notificaciones

#### Responsabilidad
Administrar la creación, configuración y aceptación de los retos asociados a un contenido.

Cuando el destinatario acepte un reto, el componente registrará la aceptación, actualizará su estado, registrará la fecha y hora correspondiente y generará el evento que permitirá continuar con el proceso de notificación definido por el sistema.

#### Casos de uso
- Crear reto.
- Editar reto.
- Eliminar reto.
- Consultar reto.
- Aceptar reto.

#### Entidades
- Retos

#### Depende de
- Contenidos

#### Es utilizado por
- Acceso Público
- Notificaciones (consume eventos)

#### Eventos
- Reto creado.
- Reto actualizado.
- Reto eliminado.
- Reto aceptado.

#### Reglas
- Un contenido podrá tener cero o un reto.
- El reto será opcional.
- El destinatario podrá aceptar o cancelar el reto.
- Si el destinatario cancela el reto, no se registrará ninguna modificación y el contenido permanecerá bloqueado.
- La aceptación del reto será registrada por el sistema.
- Al aceptar el reto, se almacenará la fecha y hora de aceptación.
- Una vez aceptado el reto, el contenido permanecerá desbloqueado para futuras visualizaciones.
- La aceptación del reto generará el evento "Reto aceptado".
- El envío de notificaciones no será responsabilidad de este componente.

#### Observaciones
El reto representa un mecanismo de interacción basado en la aceptación de una actividad propuesta por el remitente.

A diferencia del componente Desafíos, el componente Retos no evalúa respuestas ni verifica el cumplimiento de actividades realizadas fuera del sistema.

Su responsabilidad finaliza cuando registra la aceptación del destinatario y genera el evento correspondiente para que otros componentes continúen el flujo del proceso.

---

### Componente: Acceso Público

#### Objetivo

Coordinar el acceso del destinatario a una experiencia digital, garantizando que el recorrido y la visualización de los contenidos respeten las reglas definidas por el remitente.

---

#### Responsabilidad

Gestionar la navegación pública de una experiencia digital, coordinando la interacción entre los componentes del dominio para presentar los contenidos disponibles, controlar el orden del recorrido, validar las condiciones de acceso y determinar cuándo la experiencia ha sido completada.

---

#### Casos de uso

- Acceder mediante URL pública.
- Acceder a la experiencia.
- Navegar por la experiencia.
- Visualizar contenido.
- Compartir contenido.
- Intentar acceder a un contenido.
- Finalizar experiencia.

---

#### Entidades

Ninguna.

---

#### Depende de

- Experiencias
- Participantes
- Contenidos
- Archivos
- Mensajes
- Desafíos
- Retos

---

#### Es utilizado por

- Destinatario

---

#### Eventos

Produce:

- Apertura registrada.
- Contenido visualizado.
- Experiencia completada.

Consume:

- Desafío superado.
- Reto aceptado.
---

#### Reglas

- El acceso a la experiencia se realizará mediante el slug público de la experiencia.
- Solo podrán visualizarse las experiencias publicadas.
- Durante la primera visualización, el destinatario deberá recorrer los contenidos respetando el orden definido por el remitente.
- Una vez completada la experiencia, el destinatario podrá acceder libremente a cualquier contenido disponible.
- Si un contenido posee un mensaje asociado, este será mostrado antes del contenido correspondiente.
- Si un contenido posee un desafío pendiente, el acceso al contenido dependerá del resultado informado por el componente Desafíos.
- Si un contenido posee un reto pendiente, el acceso al contenido dependerá del resultado informado por el componente Retos.
- Una vez que un desafío haya sido superado, no volverá a solicitarse para futuras visualizaciones del mismo contenido.
- Una vez que un reto haya sido aceptado, no volverá a solicitarse para futuras visualizaciones del mismo contenido.
- Los contenidos configurados para estar disponibles en una fecha futura permanecerán bloqueados hasta que dicha condición se cumpla o exista otro mecanismo configurado para habilitar su acceso.
- Una experiencia será considerada completada cuando el destinatario haya visualizado todos los contenidos disponibles durante el recorrido.
- Los contenidos bloqueados únicamente por una fecha futura no impedirán que una experiencia sea considerada completada, siempre que exista al menos otro contenido disponible para finalizar el recorrido.
- Si la experiencia está compuesta únicamente por contenidos bloqueados por una fecha futura, no podrá considerarse completada hasta que alguno de ellos sea visualizado.
- Si una experiencia deja de estar disponible, el destinatario visualizará un mensaje informativo en lugar de un error técnico.

---

#### Observaciones

El componente Acceso Público no administra entidades propias ni implementa reglas de negocio pertenecientes a otros componentes.

Su responsabilidad consiste en coordinar el recorrido del destinatario consultando el estado proporcionado por los componentes especializados del dominio.

La validación de desafíos corresponde exclusivamente al componente Desafíos.

La validación de retos corresponde exclusivamente al componente Retos.

La disponibilidad de la experiencia corresponde al componente Experiencias.

La representación visual de la navegación, las tarjetas, los carruseles, las animaciones y cualquier otro elemento de la interfaz será responsabilidad exclusiva de la aplicación cliente.

---

### Componente: Notificaciones

#### Objetivo

Administrar las notificaciones generadas por los eventos relevantes del dominio, conservando un historial permanente para el remitente y coordinando su entrega mediante los mecanismos de comunicación disponibles.

---

#### Responsabilidad

El componente Notificaciones escucha eventos de dominio generados por otros componentes del sistema. Cuando ocurre un evento relevante, determina si corresponde generar una notificación para el remitente, registra la notificación y la pone a disposición para su visualización desde el Acceso Público.

Experiencias
        │
        ▼
Contenidos
        │
        ▼
Mensajes / Archivos / Desafíos / Retos
        │
        ▼
Acceso Público
        │
        ▼
Experiencia completada
        │
        ├──────────────► Notificaciones
        │                       ▲
        │                       │
Reto aceptado ──────────────────┘
---

#### Casos de uso

- Crear notificación.
- Consultar notificaciones.
- Consultar notificaciones no leídas.
- Marcar notificación como leída.
- Procesar envío de notificación.

---

#### Entidades

- Notificación

---

#### Depende de

Retos ───────────────► Notificaciones
(Evento: Reto aceptado)

Experiencias ────────► Notificaciones
(Evento: Experiencia completada)

Notificaciones ──────► PostgreSQL
(Registra notificación)

Acceso Público ──────► PostgreSQL
(Consulta historial de notificaciones)

---

#### Es utilizado por

- Remitente

---

#### Eventos

Produce:

- Notificación creada.
- Notificación enviada.

Consume:

- Reto aceptado.
- Experiencia completada.

---

#### Reglas

- Solo los eventos definidos como notificables generarán una notificación.
- Cada evento notificable generará una única notificación.
- Toda notificación deberá almacenarse antes de iniciar el proceso de entrega.
- Cada notificación conservará el mensaje generado por el sistema en el momento de su creación.
- Las notificaciones formarán parte del historial permanente del remitente.
- El historial permitirá consultar todas las notificaciones o únicamente las no leídas.
- El remitente podrá marcar una notificación como leída.
- El fallo en la entrega de una notificación no afectará el flujo principal de la experiencia del destinatario.
- Cuando la entrega falle, la notificación permanecerá pendiente hasta que el sistema pueda reintentar su envío.
- El mecanismo utilizado para entregar la notificación será responsabilidad exclusiva del componente y podrá variar sin afectar al dominio.

---

#### Observaciones

El componente Notificaciones desacopla los eventos del dominio de los mecanismos de comunicación utilizados para informar al remitente.

Su responsabilidad no consiste únicamente en entregar notificaciones, sino también en conservar un historial permanente de las mismas como parte del dominio de la aplicación.

Los proveedores de entrega (Push, correo electrónico, servicios de mensajería u otros) constituyen detalles de infraestructura y no forman parte del modelo de dominio.

El componente únicamente reacciona a los eventos del dominio definidos como notificables.

La generación de una notificación y su entrega representan procesos independientes; por ello, un fallo durante la entrega nunca modificará el resultado de la operación de negocio que originó el evento.

---

### Relaciones entre Componentes
                    API REST

                     │
      ┌──────────────┴──────────────┐
      │                             │
      ▼                             ▼
 Acceso Público              Experiencias
                                    │
      ┌─────────────────────────────┼─────────────────────────────┐
      ▼                             ▼                             ▼
 Participantes                Contenidos                   Notificaciones
                                    │
           ┌────────────────────────┼────────────────────────┐
           ▼                        ▼                        ▼
      Mensajes                 Archivos                Desafíos
                                                              │
                                                              ▼
                                                           Retos
                                                              │
                                                              ▼
                                             Servicio de entrega de notificaciones

(Se documentará durante el diseño.)

---

### Diagramas - Modelo C4 Nivel 3
### Diagrama — (Componente Experiencias)

```mermaid
flowchart LR

%%==================================================
%% Componente principal
%%==================================================

EXP["⚙️ Experiencias"]

%%==================================================
%% Componentes relacionados
%%==================================================

PART["👥 Participantes"]

CONT["📦 Contenidos"]

NOTI["🔔 Notificaciones"]

PUBLIC["🌐 Acceso Público"]

DB[("🗄️ PostgreSQL")]

%%==================================================
%% Relaciones
%%==================================================

PUBLIC -->|Consulta experiencias| EXP

EXP -->|Administra participantes| PART

EXP -->|Administra contenidos| CONT

EXP -->|Solicita envío de notificaciones| NOTI

EXP -->|Persiste información| DB

%%==================================================
%% Estilos
%%==================================================

classDef component fill:#B7F0C1,stroke:#239B56,stroke-width:2px,color:#000;

classDef service fill:#DDEEFF,stroke:#3498DB,stroke-width:2px,color:#000;

classDef database fill:#FFF2CC,stroke:#C49A00,stroke-width:2px,color:#000;

class EXP component

class PART,CONT,NOTI,PUBLIC service

class DB database
```
---
```mermaid
flowchart LR

%%==================================================
%% Componentes relacionados
%%==================================================

AP["🌐 Acceso Público"]

PART["👥 Participantes"]

CONT["📦 Contenidos"]

%%==================================================
%% Componente principal
%%==================================================

subgraph EXP["⚙️ Componente: Experiencias"]

OBJ["🎯
Administrar el ciclo de vida
de una experiencia digital"]

ENT["🗂️ Entidades

• Experiencia
• Estado"]

CASOS["📋 Casos de uso

• Crear experiencia
• Editar experiencia
• Eliminar (lógica)
• Duplicar experiencia
• Listar experiencias
• Obtener experiencia
• Publicar experiencia
• Vista previa"]

EVENTOS["📢 Eventos

Produce:
• Experiencia creada
• Experiencia actualizada
• Experiencia publicada
• Experiencia desactivada
• Estado actualizado

Consume:
• Apertura registrada"]

end

%%==================================================
%% Relaciones
%%==================================================

EXP -->|Depende de| PART
EXP -->|Depende de| CONT

AP -->|Utiliza| EXP

%%==================================================
%% Estilos
%%==================================================

classDef component fill:#D5F5E3,stroke:#239B56,stroke-width:2px,color:#000;

classDef internal fill:#EBF5FB,stroke:#3498DB,stroke-width:1.5px,color:#000;

classDef external fill:#FCF3CF,stroke:#B7950B,stroke-width:2px,color:#000;

class EXP component

class OBJ,ENT,CASOS,EVENTOS internal

class AP,PART,CONT external
```
---
### Diagrama —  (Componente Participantes)
```mermaid
flowchart LR

%%==================================================
%% Componentes consumidores
%%==================================================

EXP["⚙️ Experiencias"]

PUBLIC["🌐 Acceso Público"]

%%==================================================
%% Componente principal
%%==================================================

PART["👥 Participantes"]

%%==================================================
%% Dependencias
%%==================================================

DB[("🗄️ PostgreSQL")]

%%==================================================
%% Relaciones
%%==================================================

EXP -->|Administra participantes| PART

PUBLIC -->|Consulta participantes| PART

PART -->|Depende de la experiencia| EXP

PART -->|Persiste información| DB

%%==================================================
%% Estilos
%%==================================================

classDef component fill:#B7F0C1,stroke:#239B56,stroke-width:2px,color:#000;
classDef service fill:#DDEEFF,stroke:#3498DB,stroke-width:2px,color:#000;
classDef database fill:#FFF2CC,stroke:#C49A00,stroke-width:2px,color:#000;

class PART component
class EXP,PUBLIC service
class DB database
```
---
```mermaid
flowchart TB

subgraph PART["👥 Componente: Participantes"]

OBJ["🎯 Objetivo

Administrar la información
del remitente y destinatario"]

ENT["🗂️ Entidades

• Participante
• Rol"]

CASOS["📋 Casos de uso

• Registrar remitente
• Registrar destinatario
• Editar participante
• Obtener participante
• Consultar participantes"]

EVENTOS["📢 Eventos

Produce:
• Participante registrado
• Participante actualizado

Consume:
• Experiencia creada
• Experiencia actualizada"]

DEP["🔗 Dependencias

• Experiencias
• Acceso Público"]

OBJ --> ENT
ENT --> CASOS
CASOS --> EVENTOS
EVENTOS --> DEP

end

classDef component fill:#D5F5E3,stroke:#239B56,stroke-width:2px,color:#000;
classDef section fill:#EBF5FB,stroke:#3498DB,stroke-width:1.5px,color:#000;

class PART component
class OBJ,ENT,CASOS,EVENTOS,DEP section
```
---

### Diagrama —  (Componente Contenidos)

```mermaid
flowchart TB

%% ==========================================================
%% Componentes
%% ==========================================================

CON["Contenidos"]

MSG["Mensajes"]

RET["Retos"]

ARC["Archivos"]

DB[("Base de Datos<br/><br/><b>PostgreSQL</b>")]

%% ==========================================================
%% Relaciones
%% ==========================================================

CON -->|Gestiona mensajes| MSG
CON -->|Gestiona retos| RET
CON -->|Gestiona archivos| ARC

CON -->|Persiste información| DB

%%==================================================
%% Estilos
%%==================================================

classDef primary fill:#82E0AA,stroke:#1E8449,stroke-width:3px,color:#000;

classDef container fill:#D5F5E3,stroke:#239B56,stroke-width:2px,color:#000;

classDef database fill:#FCF3CF,stroke:#B7950B,stroke-width:2px,color:#000;

class CON primary;
class MSG,RET,ARC container;
class DB database;
```
---
```mermaid
flowchart LR

%%==================================================
%% Componentes consumidores
%%==================================================

EXP["⚙️ Experiencias"]

PUBLIC["🌐 Acceso Público"]

%%==================================================
%% Componente principal
%%==================================================

CONT["📦 Contenidos"]

%%==================================================
%% Dependencias
%%==================================================

MSG["💌 Mensajes"]

FILE["📁 Archivos"]

DES["🏆 Desafíos"]

DB[("🗄️ PostgreSQL")]

%%==================================================
%% Relaciones
%%==================================================

EXP -->|Administra contenidos| CONT

PUBLIC -->|Consulta contenidos| CONT

CONT -->|Gestiona mensajes| MSG

CONT -->|Gestiona archivos| FILE

CONT -->|Gestiona desafíos| DES

CONT -->|Persiste información| DB

%%==================================================
%% Estilos
%%==================================================

classDef component fill:#B7F0C1,stroke:#239B56,stroke-width:2px,color:#000;
classDef service fill:#DDEEFF,stroke:#3498DB,stroke-width:2px,color:#000;
classDef database fill:#FFF2CC,stroke:#C49A00,stroke-width:2px,color:#000;

class CONT component
class EXP,PUBLIC,MSG,FILE,DES service
class DB database
```
---
```mermaid
flowchart TB

subgraph CONT["📦 Componente: Contenidos"]

OBJ["🎯 Objetivo

Administrar los contenidos
que conforman una experiencia digital"]

ENT["🗂️ Entidades

• Contenido
• TipoContenido"]

CASOS["📋 Casos de uso

• Crear contenido
• Editar contenido
• Eliminar contenido
• Reordenar contenido
• Obtener contenido
• Listar contenidos"]

EVENTOS["📢 Eventos

Produce:
• Contenido creado
• Contenido actualizado
• Contenido eliminado
• Orden actualizado

Consume:
• Experiencia creada
• Experiencia actualizada"]

DEP["🔗 Dependencias

• Experiencias
• Mensajes
• Archivos
• Desafíos"]

OBJ --> ENT
ENT --> CASOS
CASOS --> EVENTOS
EVENTOS --> DEP

end

classDef component fill:#D5F5E3,stroke:#239B56,stroke-width:2px,color:#000;
classDef section fill:#EBF5FB,stroke:#3498DB,stroke-width:1.5px,color:#000;

class CONT component
class OBJ,ENT,CASOS,EVENTOS,DEP section
```
---
### Diagrama —  (Componente Mensajes)

```mermaid
flowchart TB

%% ==========================================================
%% Componentes
%% ==========================================================

MSG["Mensajes"]

DB[("Base de Datos<br/><br/><b>PostgreSQL</b>")]

%% ==========================================================
%% Relaciones
%% ==========================================================

MSG -->|Persiste información| DB

%% ==========================================================
%% Estilos
%% ==========================================================

classDef primary fill:#82E0AA,stroke:#1E8449,stroke-width:3px,color:#000;
classDef container fill:#D5F5E3,stroke:#239B56,stroke-width:2px,color:#000;
classDef database fill:#FCF3CF,stroke:#B7950B,stroke-width:2px,color:#000;

class MSG primary;
class DB database;
```
--- 
```mermaid
flowchart LR

%%==================================================
%% Sistema
%%==================================================

subgraph SYS["Sistema de Experiencias Digitales"]

CONT["📦 Contenidos"]

PUBLIC["🌐 Acceso Público"]

MSG["💌 Mensajes"]

DB[("🗄️ PostgreSQL")]

CONT -->|Gestiona mensajes| MSG

PUBLIC -->|Consulta mensajes| MSG

MSG -->|Persiste información| DB

end

%%==================================================
%% Estilos
%%==================================================

classDef component fill:#B7F0C1,stroke:#239B56,stroke-width:2px,color:#000;
classDef service fill:#DDEEFF,stroke:#3498DB,stroke-width:2px,color:#000;
classDef database fill:#FFF2CC,stroke:#C49A00,stroke-width:2px,color:#000;

class MSG component
class CONT,PUBLIC service
class DB database
```
---
```mermaid
flowchart TB

subgraph MSG["💌 Componente: Mensajes"]

OBJ["🎯 Objetivo

Administrar los mensajes
personalizados de una
experiencia digital"]

ENT["🗂️ Entidades

• Mensaje"]

CASOS["📋 Casos de uso

• Crear mensaje
• Editar mensaje
• Eliminar mensaje
• Obtener mensaje
• Consultar mensaje"]

EVENTOS["📢 Eventos

Produce:
• Mensaje creado
• Mensaje actualizado
• Mensaje eliminado

Consume:
• Contenido creado
• Contenido actualizado"]

DEP["🔗 Dependencias

⚙️ Contenidos"]

OBJ --> ENT
ENT --> CASOS
CASOS --> EVENTOS
EVENTOS --> DEP

end

classDef component fill:#D5F5E3,stroke:#239B56,stroke-width:2px,color:#000;
classDef section fill:#EBF5FB,stroke:#3498DB,stroke-width:1.5px,color:#000;

class MSG component
class OBJ,ENT,CASOS,EVENTOS,DEP section
```
---
### Diagrama — (Componente Retos)

```mermaid
flowchart TB

%% ==========================================================
%% Componentes
%% ==========================================================

RET["Retos"]

PRE["Preguntas"]

DB[("Base de Datos<br/><br/><b>PostgreSQL</b>")]

%% ==========================================================
%% Relaciones
%% ==========================================================

RET -->|Gestiona preguntas| PRE

RET -->|Persiste información| DB

%% ==========================================================
%% Estilos
%% ==========================================================

classDef primary fill:#82E0AA,stroke:#1E8449,stroke-width:3px,color:#000;
classDef container fill:#D5F5E3,stroke:#239B56,stroke-width:2px,color:#000;
classDef database fill:#FCF3CF,stroke:#B7950B,stroke-width:2px,color:#000;

class RET primary;
class PRE container;
class DB database;
```
---
```mermaid
flowchart LR

subgraph SYS["Sistema de Experiencias Digitales"]

DES["🏆 Desafíos"]

PUBLIC["🌐 Acceso Público"]

RET["🎯 Retos"]

NOTI["🔔 Notificaciones"]

DB[("🗄️ PostgreSQL")]

DES -->|Administra retos| RET

PUBLIC -->|Responde retos| RET

RET -->|Publica evento<br/>Reto aceptado| NOTI

RET -->|Persiste información| DB

end

classDef component fill:#B7F0C1,stroke:#239B56,stroke-width:2px,color:#000;
classDef service fill:#DDEEFF,stroke:#3498DB,stroke-width:2px,color:#000;
classDef database fill:#FFF2CC,stroke:#C49A00,stroke-width:2px,color:#000;

class RET component
class DES,PUBLIC,NOTI service
class DB database
```
---
```mermaid
flowchart TB

subgraph RET["🎯 Componente: Retos"]

OBJ["🎯 Objetivo

Administrar los retos
que conforman un desafío
y registrar su resolución"]

ENT["🗂️ Entidades

• Reto
• Respuesta"]

CASOS["📋 Casos de uso

• Crear reto
• Editar reto
• Eliminar reto
• Obtener reto
• Validar respuesta
• Registrar respuesta
• Consultar resultado"]

EVENTOS["📢 Eventos

Produce:
• Reto creado
• Reto actualizado
• Reto eliminado
• Reto respondido

Consume:
• Desafío creado
• Desafío actualizado"]

DEP["🔗 Dependencias

⚙️ Desafíos

⚙️ Acceso Público"]

OBJ --> ENT
ENT --> CASOS
CASOS --> EVENTOS
EVENTOS --> DEP

end

classDef component fill:#D5F5E3,stroke:#239B56,stroke-width:2px,color:#000;
classDef section fill:#EBF5FB,stroke:#3498DB,stroke-width:1.5px,color:#000;

class RET component
class OBJ,ENT,CASOS,EVENTOS,DEP section
```
---

### Diagrama — (Componente Desafios)

```mermaid
flowchart LR

%%==================================================
%% Sistema
%%==================================================

subgraph SYS["Sistema de Experiencias Digitales"]

CONT["📦 Contenidos"]

PUBLIC["🌐 Acceso Público"]

DES["🏆 Desafíos"]

RET["🎯 Retos"]

DB[("🗄️ PostgreSQL")]

CONT -->|Gestiona desafíos| DES

PUBLIC -->|Consulta desafíos| DES

DES -->|Administra retos| RET

DES -->|Persiste información| DB

end

%%==================================================
%% Estilos
%%==================================================

classDef component fill:#B7F0C1,stroke:#239B56,stroke-width:2px,color:#000;
classDef service fill:#DDEEFF,stroke:#3498DB,stroke-width:2px,color:#000;
classDef database fill:#FFF2CC,stroke:#C49A00,stroke-width:2px,color:#000;

class DES component
class CONT,PUBLIC,RET service
class DB database
```
--- 
```mermaid
flowchart TB

subgraph DES["🏆 Componente: Desafíos"]

OBJ["🎯 Objetivo

Administrar los desafíos
asociados a una
experiencia digital"]

ENT["🗂️ Entidades

• Desafío"]

CASOS["📋 Casos de uso

• Crear desafío
• Editar desafío
• Eliminar desafío
• Obtener desafío
• Consultar desafío"]

EVENTOS["📢 Eventos

Produce:
• Desafío creado
• Desafío actualizado
• Desafío eliminado

Consume:
• Contenido creado
• Contenido actualizado"]

DEP["🔗 Dependencias

⚙️ Contenidos

⚙️ Retos"]

OBJ --> ENT
ENT --> CASOS
CASOS --> EVENTOS
EVENTOS --> DEP

end

classDef component fill:#D5F5E3,stroke:#239B56,stroke-width:2px,color:#000;
classDef section fill:#EBF5FB,stroke:#3498DB,stroke-width:1.5px,color:#000;

class DES component
class OBJ,ENT,CASOS,EVENTOS,DEP section
```
---
### Diagrama — (Componente Acceso Público)

```mermaid
flowchart LR

%%==================================================
%% Sistema
%%==================================================

subgraph SYS["Sistema de Experiencias Digitales"]

EXP["⚙️ Experiencias"]

PART["👥 Participantes"]

CONT["📦 Contenidos"]

FILE["📁 Archivos"]

MSG["💌 Mensajes"]

DES["🏆 Desafíos"]

RET["🎯 Retos"]

PUBLIC["🌐 Acceso Público"]

NOTI["🔔 Notificaciones"]

DB[("🗄️ PostgreSQL")]

%% Relaciones

PUBLIC -->|Consulta experiencia| EXP

PUBLIC -->|Obtiene participantes| PART

PUBLIC -->|Obtiene contenidos| CONT

PUBLIC -->|Visualiza archivos| FILE

PUBLIC -->|Visualiza mensajes| MSG

PUBLIC -->|Ejecuta desafíos| DES

PUBLIC -->|Responde retos| RET

PUBLIC -->|Publica evento<br/>Experiencia completada| NOTI

PUBLIC -->|Registra acceso| DB

end

%%==================================================
%% Estilos
%%==================================================

classDef component fill:#B7F0C1,stroke:#239B56,stroke-width:2px,color:#000;

classDef service fill:#DDEEFF,stroke:#3498DB,stroke-width:2px,color:#000;

classDef database fill:#FFF2CC,stroke:#C49A00,stroke-width:2px,color:#000;

class PUBLIC component

class EXP,PART,CONT,FILE,MSG,DES,RET,NOTI service

class DB database
```
--- 
```mermaid
flowchart TB

subgraph PUBLIC["🌐 Componente: Acceso Público"]

OBJ["🎯 Objetivo

Proporcionar al destinatario
una experiencia digital segura,
interactiva y controlada"]

ENT["🗂️ Entidades

• Sesión Pública
• Acceso
• Estado de Visualización"]

CASOS["📋 Casos de uso

• Acceder mediante enlace
• Validar acceso
• Visualizar experiencia
• Navegar contenidos
• Ejecutar desafíos
• Resolver retos
• Registrar apertura
• Registrar interacción"]

EVENTOS["📢 Eventos

Produce:
• Experiencia abierta
• Contenido visualizado
• Desafío iniciado
• Reto respondido

Consume:
• Experiencia publicada"]

DEP["🔗 Dependencias

⚙️ Experiencias

⚙️ Participantes

⚙️ Contenidos

⚙️ Archivos

⚙️ Mensajes

⚙️ Desafíos

⚙️ Retos"]

OBJ --> ENT
ENT --> CASOS
CASOS --> EVENTOS
EVENTOS --> DEP

end

%%==================================================
%% Estilos
%%==================================================

classDef component fill:#D5F5E3,stroke:#239B56,stroke-width:2px,color:#000;

classDef section fill:#EBF5FB,stroke:#3498DB,stroke-width:1.5px,color:#000;

class PUBLIC component

class OBJ,ENT,CASOS,EVENTOS,DEP section
```
---
### Diagrama — (Componente Archivos)

```mermaid
flowchart TB

%% ==========================================================
%% Componentes
%% ==========================================================

ARC["Archivos"]

DB[("Base de Datos<br/><br/><b>PostgreSQL</b>")]

CLOUD["Sistema Externo<br/><br/><b>Cloudinary</b>"]

%% ==========================================================
%% Relaciones
%% ==========================================================

ARC -->|Persiste metadatos| DB

ARC -->|Almacena archivos| CLOUD

%% ==========================================================
%% Estilos
%% ==========================================================

classDef primary fill:#82E0AA,stroke:#1E8449,stroke-width:3px,color:#000;
classDef container fill:#D5F5E3,stroke:#239B56,stroke-width:2px,color:#000;
classDef database fill:#FCF3CF,stroke:#B7950B,stroke-width:2px,color:#000;
classDef external fill:#EBEDEF,stroke:#5D6D7E,stroke-width:2px,color:#000;

class ARC primary;
class DB database;
class CLOUD external;
```
--- 
```mermaid
flowchart LR

%%==================================================
%% Sistema
%%==================================================

subgraph SYS["Sistema de Experiencias Digitales"]

CONT["📦 Contenidos"]

PUBLIC["🌐 Acceso Público"]

FILE["📁 Archivos"]

DB[("🗄️ PostgreSQL")]

CONT -->|Gestiona archivos| FILE

PUBLIC -->|Consulta archivos| FILE

FILE -->|Persiste metadatos| DB

end

%%==================================================
%% Servicio Externo
%%==================================================

CLOUD["☁️ Cloudinary"]

FILE -->|Almacena archivos físicos| CLOUD

%%==================================================
%% Estilos
%%==================================================

classDef component fill:#B7F0C1,stroke:#239B56,stroke-width:2px,color:#000;

classDef service fill:#DDEEFF,stroke:#3498DB,stroke-width:2px,color:#000;

classDef database fill:#FFF2CC,stroke:#C49A00,stroke-width:2px,color:#000;

classDef external fill:#F4ECF7,stroke:#8E44AD,stroke-width:2px,color:#000,stroke-dasharray:6 4;

class FILE component

class CONT,PUBLIC service

class DB database

class CLOUD external
```
---
```mermaid
flowchart TB

subgraph FILE["📁 Componente: Archivos"]

OBJ["🎯 Objetivo

Administrar los archivos
digitales asociados a
los contenidos"]

ENT["🗂️ Entidades

• Archivo"]

CASOS["📋 Casos de uso

• Subir archivo
• Obtener archivo
• Eliminar archivo
• Validar archivo
• Generar miniatura
• Consultar archivo"]

EVENTOS["📢 Eventos

Produce:
• Archivo cargado
• Archivo eliminado

Consume:
• Contenido creado
• Contenido actualizado"]

DEP["🔗 Dependencias

• Contenidos
• Cloudinary"]

OBJ --> ENT
ENT --> CASOS
CASOS --> EVENTOS
EVENTOS --> DEP

end

classDef component fill:#D5F5E3,stroke:#239B56,stroke-width:2px,color:#000;

classDef section fill:#EBF5FB,stroke:#3498DB,stroke-width:1.5px,color:#000;

class FILE component

class OBJ,ENT,CASOS,EVENTOS,DEP section
```
---
### Diagrama — (Componente Notificaciones)

```mermaid
flowchart TB

%% ==========================================================
%% Componentes
%% ==========================================================

NOT["Notificaciones"]

RET["Retos"]

ACC["Acceso Público"]

EXP["Experiencias"]

EXT["Servicios de entrega"]

%% ==========================================================
%% Relaciones
%% ==========================================================

RET -->|Evento: Reto aceptado| NOT
ACC -->|Evento: Experiencia completada| NOT

NOT -->|Consulta historial de la experiencia| EXP

NOT -->|Delega la entrega| EXT

%% ==========================================================
%% Estilos
%% ==========================================================

classDef primary fill:#82E0AA,stroke:#1E8449,stroke-width:3px,color:#000;
classDef container fill:#D5F5E3,stroke:#239B56,stroke-width:2px,color:#000;
classDef external fill:#EBEDEF,stroke:#5D6D7E,stroke-width:2px,color:#000;

class NOT primary;
class RET,ACC,EXP container;
class EXT external;
```
---
```mermaid
flowchart LR

%%==================================================
%% Sistema
%%==================================================

subgraph SYS["Sistema de Experiencias Digitales"]

EXP["⚙️ Experiencias"]

RET["🎯 Retos"]

PUBLIC["🌐 Acceso Público"]

NOTI["🔔 Notificaciones"]

DB[("🗄️ PostgreSQL")]

%% Relaciones

EXP -->|Solicita envío de notificaciones| NOTI

RET -->|Publica evento<br/>Reto aceptado| NOTI

PUBLIC -->|Publica evento<br/>Experiencia completada| NOTI

NOTI -->|Registra historial| DB

end

%%==================================================
%% Estilos
%%==================================================

classDef component fill:#B7F0C1,stroke:#239B56,stroke-width:2px,color:#000;

classDef service fill:#DDEEFF,stroke:#3498DB,stroke-width:2px,color:#000;

classDef database fill:#FFF2CC,stroke:#C49A00,stroke-width:2px,color:#000;

class NOTI component

class EXP,RET,PUBLIC service

class DB database
```
---
```mermaid
flowchart TB

subgraph NOTI["🔔 Componente: Notificaciones"]

OBJ["🎯 Objetivo

Gestionar el envío de
notificaciones generadas
por la plataforma"]

ENT["🗂️ Entidades

• Notificación
• Historial de Notificación"]

CASOS["📋 Casos de uso

• Enviar notificación
• Reintentar envío
• Consultar historial
• Registrar resultado
• Obtener estado"]

EVENTOS["📢 Eventos

Produce:
• Notificación enviada
• Notificación fallida

Consume:
• Experiencia publicada
• Reto aceptado
• Experiencia completada"]

DEP["🔗 Dependencias

⚙️ Experiencias

⚙️ Retos

⚙️ Acceso Público"]

OBJ --> ENT
ENT --> CASOS
CASOS --> EVENTOS
EVENTOS --> DEP

end

%%==================================================
%% Estilos
%%==================================================

classDef component fill:#D5F5E3,stroke:#239B56,stroke-width:2px,color:#000;

classDef section fill:#EBF5FB,stroke:#3498DB,stroke-width:1.5px,color:#000;

class NOTI component

class OBJ,ENT,CASOS,EVENTOS,DEP section
```
---
### Observaciones

Orquestadores

- Experiencias
- Contenidos

Intermedios

- Retos
- Preguntas

Especializados (Hoja)

- Mensajes
- Archivos
- Respuestas
- Publicación
- Estadísticas

## Nivel 4 - Código

Esta sección documentará la organización física del código fuente una vez iniciada la etapa de desarrollo.

