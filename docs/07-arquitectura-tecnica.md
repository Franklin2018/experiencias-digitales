# 1. Stack Tecnológico

| Componente | Tecnología |
|------------|------------|
| Frontend | Angular |
| Backend | NestJS |
| ORM | TypeORM |
| Base de datos | MariaDB |
| Gestor de paquetes | npm |
| Almacenamiento de archivos | Cloudinary |
| Herramienta para pruebas de API | Postman |
| Control de versiones | Git |
| Repositorio remoto | GitHub |
| Despliegue Frontend | Vercel |
| Versiones | Últimas versiones estables disponibles al iniciar el desarrollo |
| Contenedores | No se utilizarán |
| Despliegue Backend | Pendiente de definición |
---
# 2. Arquitectura Backend

La aplicación Backend será desarrollada utilizando NestJS y estará organizada mediante una arquitectura modular por funcionalidades (Vertical Slicing), donde cada módulo representa una funcionalidad completa del sistema.

La implementación seguirá los principios de Clean Architecture y Domain-Driven Design (DDD), manteniendo una clara separación de responsabilidades y un bajo acoplamiento entre los módulos.

## Decisiones arquitectónicas

- Cada componente definido en el Modelo C4 Nivel 3 será implementado como un módulo independiente de NestJS.
- Cada módulo contendrá todos los elementos necesarios para implementar su funcionalidad (controladores, servicios, dominio, persistencia, DTO, etc.).
- Los módulos se comunicarán únicamente mediante sus servicios públicos, evitando el acceso directo a los repositorios de otros módulos.
- Los DTO, Commands y Queries pertenecerán a la capa `application`.
- Los eventos del dominio serán definidos en el capítulo **10. Eventos del dominio**.

## Flujo de una petición

```text
HTTP
  │
  ▼
Controller
  │
  ▼
Application Service
  │
  ▼
Repository
  │
  ▼
MariaDB
```

El `Application Service` será el encargado de coordinar cada caso de uso, delegando las responsabilidades necesarias al dominio cuando corresponda y gestionando el acceso a la persistencia mediante los repositorios.

---
# 3. Arquitectura Frontend

La aplicación Frontend será desarrollada utilizando Angular y estará organizada mediante una arquitectura modular por funcionalidades (Vertical Slicing), donde cada módulo representa una funcionalidad completa del sistema.

La implementación mantendrá una estructura alineada con la arquitectura del Backend, facilitando el desarrollo, mantenimiento y escalabilidad de la aplicación.

## Decisiones arquitectónicas

- La aplicación estará compuesta por un único proyecto Angular.
- Cada componente definido en el Modelo C4 Nivel 3 será implementado como un módulo funcional independiente.
- Se utilizarán Standalone Components como estándar para el desarrollo de la interfaz.
- La comunicación con el Backend se realizará exclusivamente mediante la API REST.
- Cada módulo gestionará sus propios servicios y modelos.
- El estado de la aplicación será administrado utilizando Angular Signals.
- La navegación se implementará mediante Angular Router.
- Los módulos mantendrán un bajo acoplamiento, comunicándose únicamente a través de interfaces y servicios públicos cuando sea necesario.
- Existirá un módulo `shared` para centralizar componentes reutilizables, directivas, pipes y utilidades comunes.

## Objetivo

La arquitectura del Frontend buscará mantener una estructura simple, modular y escalable, permitiendo desarrollar cada funcionalidad de forma independiente y manteniendo coherencia con la arquitectura definida para el Backend.

---
# 4. Organización del Proyecto

La organización del proyecto seguirá una estructura modular por funcionalidades, manteniendo la separación entre Frontend, Backend y documentación técnica.

## 4.1 Organización General

```text
experiencias-digitales/
│
├── backend/
├── frontend/
└── docs/
```

### Descripción

- **backend/**: Contiene la implementación completa de la API desarrollada con NestJS.
- **frontend/**: Contiene la aplicación desarrollada con Angular.
- **docs/**: Contiene toda la documentación técnica y funcional del proyecto.

---

## 4.2 Organización del Backend

```text
backend/
└── src/
    ├── core/
    ├── shared/
    ├── experiencias/
    │   ├── application/
    │   │   ├── dto/
    │   │   ├── commands/
    │   │   ├── queries/
    │   │   └── services/
    │   ├── domain/
    │   ├── infrastructure/
    │   ├── controllers/
    │   └── experiencias.module.ts
    │
    ├── contenidos/
    ├── archivos/
    ├── mensajes/
    ├── retos/
    ├── compartir/
    ├── notificaciones/
    └── app.module.ts
```

### Descripción

- Cada módulo representa una funcionalidad completa del sistema.
- Todos los módulos seguirán la misma estructura interna.
- La carpeta `shared` contendrá recursos reutilizables por toda la aplicación.

---

## 4.3 Organización del Frontend

```text
frontend/
└── src/
    ├── app/
    │   ├── core/
    │   ├── shared/
    │   ├── experiencias/
    │   │   ├── pages/
    │   │   ├── components/
    │   │   ├── services/
    │   │   ├── models/
    │   │   └── routes.ts
    │   │
    │   ├── contenidos/
    │   ├── archivos/
    │   ├── mensajes/
    │   ├── retos/
    │   ├── compartir/
    │   └── notificaciones/
```

### Descripción

- `core` contendrá la configuración global de la aplicación, interceptores, guards, servicios globales y configuración inicial.
- `shared` contendrá componentes reutilizables, directivas, pipes y utilidades comunes.
- Cada módulo funcional mantendrá su propia estructura interna, permitiendo desarrollar funcionalidades de forma independiente y con bajo acoplamiento.

---
# 5. Patrones de Diseño

| Patrón | Aplicación en el proyecto | Justificación |
|--------|---------------------------|---------------|
| **Repository** | Todos los módulos que persistan información (Experiencias, Contenidos, Archivos, Mensajes, Retos, Compartir y Notificaciones). | Desacopla la lógica de negocio del acceso a MariaDB mediante TypeORM. |
| **Dependency Injection** | Toda la aplicación Backend (NestJS) y Frontend (Angular). | Permite desacoplar dependencias y facilita las pruebas, el mantenimiento y la reutilización de componentes. |
| **Factory** | Creación de entidades del dominio cuando requieran inicialización o validaciones específicas (por ejemplo, Experiencias o Retos). | Centraliza la construcción de objetos complejos y evita duplicar lógica de creación. |
| **Strategy** | Servicios cuyo comportamiento pueda cambiar según el proveedor o la implementación (por ejemplo, almacenamiento de archivos, envío de notificaciones o futuras integraciones externas). | Permite sustituir una implementación por otra sin modificar la lógica de negocio. |
| **Observer** | Gestión de eventos del dominio. Por ejemplo: publicación de una experiencia, apertura de una experiencia, finalización de un reto o desbloqueo de una cápsula del tiempo. | Reduce el acoplamiento entre módulos y permite que varios componentes reaccionen al mismo evento sin depender entre sí. |
| **Singleton** | Servicios administrados por el contenedor de NestJS y Angular. | Garantiza una única instancia compartida durante el ciclo de vida de la aplicación, optimizando recursos y manteniendo un estado consistente cuando corresponda. |

---
# 6. Convenciones y Clean Code

## 6.1 Convenciones

| Elemento | Convención |
|----------|------------|
| Código fuente | Todo el código fuente se escribirá en inglés. |
| Documentación técnica | Se redactará en español. |
| Comentarios | Se escribirán en español. |
| Textos visibles al usuario | Se escribirán en español. |
| Módulos | Se nombrarán en singular. |
| Clases | PascalCase. |
| Variables y funciones | camelCase. |
| Interfaces | Prefijo `I`. |
| DTO | Sufijo `Dto`. |
| Controllers | Sufijo `Controller`. |
| Services | Sufijo `Service`. |
| Repositories | Sufijo `Repository`. |
| Entities | Sufijo `Entity`. |
| Archivos | kebab-case. |
| Constantes | UPPER_SNAKE_CASE. |
| Enumeraciones | PascalCase. |
| Git Commits | Inglés utilizando Conventional Commits. |

## 6.2 Principios de Clean Code

- Aplicar el principio de Responsabilidad Única (SRP).
- Mantener funciones y métodos pequeños, con una única responsabilidad.
- Evitar la duplicación de código (DRY).
- Priorizar soluciones simples (KISS).
- No implementar funcionalidades que aún no sean necesarias (YAGNI).
- Utilizar nombres descriptivos para clases, métodos y variables.
- Evitar números y cadenas mágicas utilizando constantes o enumeraciones.
- Preferir composición sobre herencia cuando sea posible.
- Mantener un manejo consistente de excepciones.
- Documentar únicamente cuando el código no sea suficientemente expresivo.
---
# 7. Base de Datos

## 7.1 Decisiones de Diseño

| Elemento | Decisión |
|----------|----------|
| Motor de Base de Datos | MariaDB |
| ORM | TypeORM |
| Tipo de Base de Datos | Base de datos relacional única |
| Claves Primarias | UUID |
| Eliminación de registros | Soft Delete (`deletedAt`) |
| Auditoría | Todas las entidades incluirán `createdAt`, `updatedAt` y `deletedAt` cuando corresponda. |
| Relaciones | Mediante claves foráneas (Foreign Keys). |
| Integridad referencial | Gestionada mediante restricciones de la base de datos y TypeORM. |
| Normalización | Modelo de datos normalizado para evitar duplicidad de información. |
| Almacenamiento de archivos | La base de datos almacenará únicamente metadatos de los archivos. Los archivos físicos permanecerán en Cloudinary. |

## 7.2 Modelo del Dominio

El modelo del dominio estará compuesto por las siguientes entidades principales:

| Entidad | Descripción |
|----------|-------------|
| Experience | Representa una experiencia digital creada por un remitente para uno o varios destinatarios. |
| Sender | Representa a la persona que crea y envía la experiencia. |
| Recipient | Representa a la persona que recibe la experiencia. |
| Content | Representa un contenido perteneciente a una experiencia. |
| Message | Representa un mensaje personalizado dentro de un contenido. |
| Challenge | Representa un desafío que debe completar el destinatario. |
| Question | Representa una pregunta perteneciente a un reto. |
| AnswerOption | Representa una opción de respuesta para una pregunta. |
| File | Representa un archivo multimedia asociado a un contenido. |
| Notification | Representa una notificación generada por el sistema. |
| Task | Representa un reto que debe aceptar el destinatario. |

## 7.3 Relaciones entre Entidades

| Entidad | Relación | Entidad | Cardinalidad |
|----------|----------|---------|--------------|
| Experience | pertenece a | Sender | N : 1 |
| Experience | se comparte con | Recipient | N : N |
| Experience | contiene | Content | 1 : N |
| Content | puede contener | Message | 1 : 0..1 |
| Content | puede contener | Challenge | 1 : 0..1 |
| Content | puede contener | File | 1 : N |
| Challenge | contiene | Question | 1 : N |
| Question | contiene | AnswerOption | 1 : N |
| Experience | genera | Notification | 1 : N |

## 7.4 Modelo Relacional

```mermaid
erDiagram

    Sender ||--o{ Experience : creates

    Experience ||--o{ Content : contains
    Experience ||--o{ Notification : generates

    Recipient ||--o{ ExperienceRecipient : receives
    Experience ||--o{ ExperienceRecipient : shared_with

    Content ||--o| Message : contains
    Content ||--o{ File : contains
    Content ||--o| Task : contains
    Content ||--o| Challenge : contains

    Challenge ||--o{ Question : contains
    Question ||--o{ AnswerOption : contains
```
---
## 7.4 Modelo Relacional

El modelo relacional estará compuesto por las siguientes tablas:

| Tabla | Descripción |
|--------|-------------|
| sender | Información del remitente de una experiencia. |
| recipient | Información de los destinatarios. |
| experience | Información principal de la experiencia digital. |
| experience_recipient | Tabla intermedia para la relación N:N entre experiencias y destinatarios. |
| content | Unidad de contenido perteneciente a una experiencia. |
| message | Mensajes asociados a un contenido. |
| task | Retos simples asociados a un contenido. |
| challenge | Desafíos asociados a un contenido. |
| question | Preguntas pertenecientes a un desafío. |
| answer_option | Opciones de respuesta de una pregunta. |
| file | Archivos digitales asociados a un contenido. |
| notification | Notificaciones generadas por el sistema. |

> La estructura detallada de cada tabla (atributos, tipos de datos, restricciones e índices) será implementada mediante las entidades de TypeORM y sus respectivas migraciones, respetando el modelo de dominio definido en esta documentación.

## 7.5 Convenciones de Persistencia

- Todas las tablas utilizarán UUID como clave primaria.
- Se utilizará Soft Delete mediante el campo `deletedAt`.
- Todas las entidades incluirán los campos `createdAt` y `updatedAt`.
- Las relaciones se implementarán mediante claves foráneas.
- Las relaciones N:N utilizarán tablas intermedias.
- Los nombres de tablas se escribirán en singular y en `snake_case`.
- Los nombres de columnas se escribirán en `snake_case`.
- Los archivos físicos no se almacenarán en la base de datos; únicamente se persistirán sus metadatos.

# 8 API REST (endpoints y contratos).

## 8.1 Convenciones

- La API seguirá el estilo arquitectónico REST.
- Todas las rutas utilizarán sustantivos en plural.
- Los datos se intercambiarán en formato JSON.
- Los identificadores de los recursos serán UUID.
- Las respuestas seguirán un formato uniforme.
- Los códigos de estado HTTP se utilizarán de acuerdo con el estándar.
- La documentación de la API será generada mediante Swagger.

## 8.2 Recursos de la API

| Recurso | Endpoint Base |
|----------|---------------|
| Experiences | `/api/experiences` |
| Senders | `/api/senders` |
| Recipients | `/api/recipients` |
| Contents | `/api/contents` |
| Messages | `/api/messages` |
| Tasks | `/api/tasks` |
| Challenges | `/api/challenges` |
| Questions | `/api/questions` |
| Answer Options | `/api/answer-options` |
| Files | `/api/files` |
| Notifications | `/api/notifications` |

## 8.3 Operaciones REST

Las operaciones CRUD seguirán las convenciones del protocolo HTTP para todos los recursos de la API.

| Método HTTP | Endpoint | Operación |
|--------------|----------|-----------|
| GET | `/api/{resource}` | Obtener la colección de recursos. |
| GET | `/api/{resource}/{id}` | Obtener un recurso específico. |
| POST | `/api/{resource}` | Crear un nuevo recurso. |
| PUT | `/api/{resource}/{id}` | Actualizar completamente un recurso. |
| PATCH | `/api/{resource}/{id}` | Actualizar parcialmente un recurso. |
| DELETE | `/api/{resource}/{id}` | Realizar la eliminación lógica (Soft Delete) del recurso. |

## 8.4 Documentación

La documentación de la API será generada automáticamente mediante Swagger/OpenAPI a partir de los controladores, DTO y decoradores implementados en NestJS.

Swagger constituirá la documentación oficial de los contratos de la API.

> Los endpoints específicos que implementen reglas de negocio (por ejemplo, publicar una experiencia, generar un código QR, desbloquear un contenido o registrar la apertura de una experiencia) serán documentados durante la implementación y formarán parte de la documentación generada automáticamente por Swagger.
---
# 9. DTO y validaciones.
## 9.1 Convenciones

- Cada recurso dispondrá de sus propios DTO.
- Los DTO pertenecerán a la capa `application`.
- Los DTO se organizarán dentro de la carpeta `dto` de cada módulo.
- Todos los DTO utilizarán el sufijo `Dto`.
- Se definirán DTO independientes para creación, actualización y respuesta cuando sea necesario.

## 9.2 Validaciones

- Todas las solicitudes serán validadas antes de ingresar a la lógica de negocio.
- Las validaciones se implementarán mediante `class-validator`.
- La transformación automática de tipos se realizará mediante `class-transformer`.
- Las reglas de negocio permanecerán en los servicios del dominio y no en los DTO.
- Los mensajes de error serán claros y consistentes para facilitar el consumo de la API.

## 9.3 Organización

Cada módulo organizará sus DTO dentro de la capa `application`.

```text
experience/
└── application/
    └── dto/
        ├── create-experience.dto.ts
        ├── update-experience.dto.ts
        └── experience-response.dto.ts
```
---
# 10. Eventos del dominio.
## 10.1 Convenciones

- Los eventos del dominio se utilizarán para comunicar cambios importantes entre módulos desacoplados.
- Los eventos serán publicados por el módulo propietario del proceso.
- Los módulos consumidores reaccionarán a los eventos sin generar dependencias directas.
- La implementación seguirá el patrón Observer.
- Los eventos representarán hechos ocurridos dentro del dominio y utilizarán nombres en pasado.

## 10.2 Eventos del Dominio

| Evento | Publicado por | Consumido por |
|---------|---------------|---------------|
| ExperienceCreated | Experience | Notification |
| ExperienceUpdated | Experience | Notification |
| ExperiencePublished | Experience | Notification |
| ExperienceOpened | Experience | Notification |
| ContentUnlocked | Content | Notification |
| TaskCompleted | Task | Notification |
| ChallengeCompleted | Challenge | Notification |

## 10.3 Flujo General

```mermaid
flowchart LR

A[Experience]
B[Content]
C[Task]
D[Challenge]

E((Domain Event))

F[Notification]

A --> E
B --> E
C --> E
D --> E

E --> F
```
---
> La publicación de eventos del dominio se utilizará únicamente para desacoplar módulos del sistema. No reemplazará la lógica principal de negocio ni el flujo normal de ejecución de la aplicación.
---
# 11. Configuración del entorno
## 11.1 Requisitos

| Componente | Requisito |
|------------|-----------|
| Sistema Operativo | Windows, Linux o macOS |
| Node.js | Última versión LTS |
| npm | Gestor de paquetes oficial |
| MariaDB | Motor de base de datos |
| Git | Control de versiones |
| XAMPP | Entorno local para MariaDB |
| Visual Studio Code | IDE recomendado |

## 11.2 Variables de Entorno

La configuración del sistema se realizará mediante variables de entorno.

Se utilizarán archivos `.env` específicos para cada entorno de ejecución.

Ejemplos:

- `.env.development`
- `.env.production`

Las credenciales y secretos nunca deberán almacenarse en el código fuente.
## 11.3 Configuración del Proyecto

- El Backend utilizará el sistema de configuración de NestJS (`@nestjs/config`).
- El Frontend utilizará los archivos `environment` propios de Angular.
- La configuración será independiente para cada entorno de ejecución.
## 11.4 Dependencias Externas

| Servicio | Propósito |
|-----------|-----------|
| Cloudinary | Almacenamiento de archivos multimedia. |
| MariaDB | Persistencia de datos. |
---
> La instalación detallada del entorno de desarrollo, así como los comandos necesarios para ejecutar el proyecto, se documentarán en el archivo `README.md` del repositorio.
---
# 12. Estrategia de pruebas
## 12.1 Objetivo

La estrategia de pruebas tiene como objetivo verificar el correcto funcionamiento del sistema durante el desarrollo, garantizando que cada módulo cumpla con los requisitos funcionales y técnicos definidos en la arquitectura.
## 12.2 Tipos de Pruebas

| Tipo de prueba | Herramienta | Propósito |
|----------------|-------------|-----------|
| Pruebas Unitarias | Jest | Verificar el comportamiento individual de clases y servicios. |
| Pruebas de Integración | Jest | Verificar la interacción entre los diferentes componentes del Backend. |
| Pruebas de API | Postman | Validar el funcionamiento de los endpoints REST. |
| Pruebas Funcionales | Navegador Web | Verificar el comportamiento del sistema desde la perspectiva del usuario. |

## 12.3 Alcance

Las pruebas deberán verificar, como mínimo:

- La correcta ejecución de la lógica de negocio.
- La validación de datos de entrada.
- La persistencia de la información.
- El correcto funcionamiento de los endpoints REST.
- La comunicación entre Backend y Frontend.
- El funcionamiento de los eventos del dominio.
- El flujo completo de las experiencias digitales.

## 12.4 Criterios

- Ninguna funcionalidad se considerará finalizada sin haber sido probada.
- Toda corrección de errores deberá ser verificada antes de integrarse al proyecto.
- Las pruebas deberán ejecutarse durante el desarrollo de cada módulo, evitando acumular validaciones al final del proyecto.
---
# 13. Seguridad
## 13.1 Autenticación

- La autenticación se implementará mediante JWT (JSON Web Token).
- Todas las rutas protegidas requerirán un token de acceso válido.
- El Backend será responsable de validar y gestionar los tokens.
## 13.2 Autorización

- El acceso a los recursos se controlará mediante roles y permisos.
- Las reglas de autorización se implementarán utilizando Guards de NestJS.
- Cada módulo será responsable de validar el acceso a sus recursos cuando corresponda.
## 13.3 Protección de la API

- Se habilitará CORS para controlar el acceso desde aplicaciones cliente autorizadas.
- Todas las solicitudes deberán pasar por el proceso de validación definido por la aplicación.
- La API responderá con códigos HTTP adecuados ante errores de autenticación o autorización.

## 13.4 Gestión de Secretos

- Las credenciales, claves y secretos se almacenarán mediante variables de entorno.
- Ningún dato sensible será incluido en el código fuente ni en el repositorio.
- Cada entorno de ejecución dispondrá de su propia configuración.

## 13.5 Buenas Prácticas

- Utilizar HTTPS en los entornos de producción.
- Mantener actualizadas las dependencias del proyecto.
- Validar todas las entradas provenientes del cliente.
- Aplicar el principio de mínimo privilegio para el acceso a los recursos.
- No exponer información sensible en los mensajes de error.
