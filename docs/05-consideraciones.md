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

Una vez aceptada la condición, el sistema permitirá generar una notificación mediante WhatsApp al creador.

---

## RN-08

Cada elemento compatible podrá compartirse individualmente.

---

## RN-09

Toda la información de la experiencia será configurada desde la página de configuración.

---

## RN-10

Todo Contenido deberá tener un archivo asociado que represente el elemento principal de la experiencia.

---

## RN-11

Todo Contenido podrá incluir un mensaje personalizado que acompañe o introduzca dicho contenido.

---

## RN-12

Todo Contenido podrá incluir un desafío opcional para controlar el acceso al mismo.

---

## RN-13

Los mensajes podrán pertenecer a la Experiencia o a un Contenido, dependiendo del momento en que deban mostrarse.

---

## RN-14

Cada Experiencia deberá contar con un identificador único (slug) utilizado para construir la URL pública de acceso.

## RN-15

Todo Contenido estará compuesto por una colección de Archivos.

La cantidad de archivos dependerá del tipo de contenido.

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

Solo existirá una experiencia activa.

---

## RS-02

No existirá autenticación.

---

## RS-03

No existirá administración de usuarios.

---

## RS-04

La configuración será realizada únicamente por el creador.

---

## RS-05

La aplicación deberá funcionar correctamente tanto en dispositivos móviles como en computadoras.

---

## RS-06

La primera versión será desarrollada utilizando Angular y NestJS.

---

## RS-07

El despliegue deberá realizarse utilizando servicios compatibles con el stack tecnológico seleccionado.

## RS-08

La primera versión utilizará un único archivo para los contenidos Carta, Video y Reconocimiento.

La arquitectura deberá permitir múltiples archivos para futuras versiones.
