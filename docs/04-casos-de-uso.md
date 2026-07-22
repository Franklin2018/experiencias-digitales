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
