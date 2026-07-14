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

├── Dominio

├── Mapa Conceptual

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

- Título
- Tipo
- Orden
- Archivos
- Mensaje
- Desafío
- Compartible
- Visible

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



├── Relaciones

└── Arquitectura General