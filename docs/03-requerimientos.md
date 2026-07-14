# Requerimientos

## Introducción

Este documento describe los requerimientos funcionales y no funcionales correspondientes a la primera versión (MVP) del proyecto.

Su objetivo es definir las funcionalidades que deberá implementar el sistema y servir como guía durante el desarrollo.

Todos los requerimientos aquí descritos pertenecen exclusivamente al alcance definido para la versión 1.0.

---

# Actores

## Creador

Es la persona encargada de configurar y preparar la experiencia digital.

Responsabilidades:

- Crear la experiencia.
- Configurar la información general.
- Cargar archivos multimedia.
- Definir mensajes personalizados.
- Configurar la cápsula del tiempo.
- Generar el código QR.

---

## Destinatario

Es la persona que recibe el detalle digital.

Responsabilidades:

- Escanear el código QR.
- Navegar por la experiencia.
- Visualizar el contenido.
- Compartir los detalles.
- Intentar acceder a la cápsula del tiempo.

---

# Requerimientos Funcionales

## RF-01 Página Home

El sistema deberá ofrecer una página principal que presente la plataforma y su propósito.

---

## RF-02 Configuración

El sistema deberá permitir configurar una experiencia digital personalizada.

Incluye:

- Información del destinatario.
- Mensaje de bienvenida.
- Carta.
- Video personalizado.
- Reconocimiento.
- Cápsula del tiempo.
- Mensajes de cada sección.
- Condición para desbloquear la cápsula.
- Número de WhatsApp del creador.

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

El sistema deberá permitir compartir individualmente cada experiencia compatible.

Ejemplos:

- Carta.
- Video.
- Reconocimiento.

---

## RF-10 WhatsApp

El sistema deberá permitir notificar al creador mediante un mensaje predefinido de WhatsApp cuando el destinatario acepte la condición para desbloquear la cápsula del tiempo.

---
## RF-11 Gestión de Archivos

El sistema deberá permitir que cada Contenido gestione uno o varios archivos asociados, dependiendo del tipo de contenido.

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
- Solo existirá un creador para la experiencia.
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