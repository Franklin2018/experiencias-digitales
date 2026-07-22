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