# 📋 Product Backlog

## Plataforma de Experiencias Digitales Personalizadas
### Versión: v1.0 (MVP) | Stack: Angular + NestJS + MariaDB + Cloudinary

---

## 🎯 Visión del Producto

Una plataforma que permite a un remitente crear una experiencia digital personalizada (carta, video, reconocimiento y cápsula del tiempo) accesible mediante un código QR único, dirigida a un único destinatario. Sin autenticación de usuarios, sin panel multiusuario.

---

## 📊 Resumen de Sprints

| Sprint | Nombre | Duración Estimada | Entregable Principal |
|--------|--------|-------------------|----------------------|
| **0** | Fundamentos y Arquitectura | 1 semana | Proyecto base funcional, BD completa, entorno configurado |
| **1** | Experiencias y Participantes | 1 semana | CRUD completo de experiencias, remitente y destinatario |
| **2** | Contenidos y Archivos Multimedia | 1 semana | Gestión de contenidos + upload a Cloudinary funcionando |
| **3** | Mensajes y Desafíos Interactivos | 1 semana | Mensajes introductorios + sistema de preguntas y respuestas |
| **4** | Retos, Notificaciones y WhatsApp | 1 semana | Flujo de aceptación de retos + notificaciones al remitente |
| **5** | Acceso Público y Navegación del Destinatario | 1 semana | Experiencia pública funcional con desbloqueo de contenidos |
| **6** | Home, QR, Compartir y Despliegue | 1 semana | Página home, generación de QR, compartir, deploy en Vercel |

---

## 🗂️ Glosario de Prioridades

- **P0 (Crítico):** Bloqueante para sprints posteriores. Debe estar al 100%.
- **P1 (Alto):** Funcionalidad core del MVP. Debe estar completo y funcional.
- **P2 (Medio):** Mejora la experiencia, pero el flujo principal funciona sin él.
- **P3 (Bajo):** Nice-to-have para v1.0. Se incluye solo si hay capacidad.

---

## 🚀 Sprint 0: Fundamentos y Arquitectura
> **Objetivo:** Tener el proyecto base ejecutándose localmente, base de datos completa, y arquitectura lista para desarrollar funcionalidad.

### Backend (NestJS)
| # | Tarea | Prioridad | Criterios de Aceptación |
|---|-------|-----------|------------------------|
| 0.1 | Inicializar proyecto NestJS con CLI | P0 | `npm run start:dev` ejecuta sin errores. Estructura modular por dominio. |
| 0.2 | Configurar TypeORM con MariaDB | P0 | Conexión establecida. Variables de entorno en `.env.development`. |
| 0.3 | Crear todas las entidades del dominio | P0 | Todas las entidades definidas: `Experience`, `Sender`, `Recipient`, `ExperienceRecipient`, `Content`, `Message`, `Task`, `Challenge`, `Question`, `AnswerOption`, `File`, `Notification`. Con UUID, `createdAt`, `updatedAt`, `deletedAt`. |
| 0.4 | Generar migraciones iniciales | P0 | Migraciones ejecutables. Soft delete configurado. Foreign keys activas. |
| 0.5 | Configurar Swagger/OpenAPI | P0 | Documentación accesible en `/api/docs`. Todos los módulos documentados. |
| 0.6 | Configurar validación global (class-validator + class-transformer) | P0 | Pipes globales activos. DTOs validan automáticamente. |
| 0.7 | Configurar módulo de configuración (`@nestjs/config`) | P0 | Variables de entorno centralizadas. Validación de variables requeridas al arrancar. |
| 0.8 | Configurar CORS y seguridad básica (Helmet) | P0 | CORS habilitado para origen del frontend. Headers de seguridad activos. |
| 0.9 | Configurar Cloudinary SDK | P0 | Módulo de almacenamiento configurado con credenciales desde `.env`. |
| 0.10 | Estructurar módulos por funcionalidad (Vertical Slicing) | P0 | Carpetas: `experiences/`, `contents/`, `files/`, `messages/`, `challenges/`, `tasks/`, `notifications/`, `public-access/`, `senders/`, `recipients/`. Cada uno con `application/`, `domain/`, `infrastructure/`. |
| 0.11 | Configurar sistema de eventos del dominio (EventEmitter2) | P0 | Eventos publicables y suscriptibles entre módulos sin acoplamiento directo. |
| 0.12 | Configurar Jest para pruebas unitarias e integración | P1 | `npm run test` y `npm run test:e2e` ejecutan sin errores. Al menos 1 test de ejemplo por módulo. |
| 0.13 | Crear DTOs base compartidos (ResponseWrapper, PaginationDto) | P1 | Respuestas uniformes en toda la API. |

### Frontend (Angular)
| # | Tarea | Prioridad | Criterios de Aceptación |
|---|-------|-----------|------------------------|
| 0.14 | Inicializar proyecto Angular 17+ con Standalone Components | P0 | `ng serve` ejecuta sin errores. Estructura modular por dominio. |
| 0.15 | Configurar Angular Router con lazy loading | P0 | Cada módulo carga bajo demanda. Rutas base definidas. |
| 0.16 | Configurar HttpClient + interceptores (base URL, errores) | P0 | Interceptor añade base URL desde environment. Manejo global de errores 4xx/5xx. |
| 0.17 | Configurar Angular Signals para estado reactivo | P0 | Servicios de estado usando Signals. Ejemplo funcional en `core/`. |
| 0.18 | Configurar módulo `shared` (componentes, pipes, directivas comunes) | P1 | Al menos: `LoadingSpinner`, `ErrorMessage`, `ConfirmDialog` reutilizables. |
| 0.19 | Configurar Tailwind CSS o sistema de diseño base | P1 | Estilos globales definidos. Paleta de colores y tipografía establecida. Responsive por defecto. |
| 0.20 | Configurar `environments/` (dev/prod) | P1 | Variables de entorno separadas. API URL configurable. |
| 0.21 | Crear layout base (Header, Footer, Container) | P1 | Layout responsive funcional. Navegación básica visible. |

### DevOps / General
| # | Tarea | Prioridad | Criterios de Aceptación |
|---|-------|-----------|------------------------|
| 0.22 | Configurar Git + GitHub (ramas: main, develop, feature/*) | P0 | Estrategia Git Flow documentada. `.gitignore` completo. |
| 0.23 | Estructurar carpeta `docs/` en el repo | P1 | Documentación técnica y funcional organizada. |
| 0.24 | Crear `README.md` con instrucciones de instalación | P1 | Cualquier desarrollador puede levantar el proyecto en < 10 minutos. |
| 0.25 | Configurar Postman / Thunder Client con colección base | P2 | Colección exportable en `/docs/postman/`. |

### 📦 Definición de "Done" Sprint 0
- [ ] Backend corre en `localhost:3000` con Swagger activo.
- [ ] Frontend corre en `localhost:4200` y consume el backend.
- [ ] Base de datos MariaDB creada con todas las tablas y relaciones.
- [ ] Cloudinary responde a una prueba de upload.
- [ ] Commit inicial en `main` y `develop`.

---

## 🚀 Sprint 1: Experiencias y Participantes
> **Objetivo:** El remitente puede crear, configurar y gestionar una experiencia digital completa con su información y la del destinatario.

### Backend
| # | Tarea | Prioridad | Criterios de Aceptación |
|---|-------|-----------|------------------------|
| 1.1 | CRUD completo de `Sender` (remitente) | P0 | Endpoints: POST/GET/PUT/PATCH/DELETE `/api/senders`. Soft delete. Validaciones de email/teléfono opcionales. |
| 1.2 | CRUD completo de `Recipient` (destinatario) | P0 | Endpoints: POST/GET/PUT/PATCH/DELETE `/api/recipients`. Campos: nombre, email (opcional), teléfono (opcional), cumpleaños (solo día/mes). |
| 1.3 | CRUD completo de `Experience` | P0 | Endpoints: POST/GET/PUT/PATCH/DELETE `/api/experiences`. Incluye: nombre, slug (único), descripción, fecha del evento, estado (draft/ready/open/finished). |
| 1.4 | Relación Experience ↔ Sender (N:1) | P0 | Una experiencia tiene exactamente 1 remitente. Validación al crear. |
| 1.5 | Relación Experience ↔ Recipient (N:N vía tabla intermedia) | P0 | Tabla `experience_recipient`. Una experiencia tiene exactamente 1 destinatario en MVP. |
| 1.6 | Generación automática de slug único | P0 | Si no se proporciona, se genera desde el nombre. Validación de unicidad. |
| 1.7 | Máquina de estados de Experience | P1 | Transiciones controladas: draft → ready → open → finished. No se permite modificar slug si está publicada. |
| 1.8 | Endpoint de publicación de experiencia | P1 | `POST /api/experiences/:id/publish`. Cambia estado a `ready`. Valida que tenga al menos 1 contenido (si hay contenidos creados). |
| 1.9 | Eventos de dominio: `ExperienceCreated`, `ExperienceUpdated`, `ExperiencePublished` | P1 | Eventos emitidos correctamente. Módulo Notification los consume (placeholder). |
| 1.10 | Pruebas unitarias e integración del módulo Experiences | P1 | Cobertura > 70% para servicios y controladores. |

### Frontend
| # | Tarea | Prioridad | Criterios de Aceptación |
|---|-------|-----------|------------------------|
| 1.11 | Página de configuración del remitente | P0 | Formulario para crear/editar remitente. Validaciones en tiempo real. |
| 1.12 | Página de configuración del destinatario | P0 | Formulario para crear/editar destinatario. Campos condicionales. |
| 1.13 | Página de creación de experiencia | P0 | Formulario con: nombre, descripción, fecha del evento, selección de remitente/destinatario. Generación automática de slug preview. |
| 1.14 | Página de edición de experiencia | P0 | Permite modificar todos los campos excepto slug si está publicada. |
| 1.15 | Lista de experiencias (panel del remitente) | P0 | Tabla/cards con estado, fecha, acciones (editar, eliminar, publicar, vista previa). |
| 1.16 | Vista previa básica de experiencia | P1 | Pantalla que muestra cómo se verá la experiencia (sin contenidos aún). URL basada en slug. |
| 1.17 | Servicios Angular con Signals para Experiencias, Senders, Recipients | P0 | Signals reactivos. CRUD completo funcionando desde la UI. |
| 1.18 | Navegación del panel del remitente | P1 | Menú lateral o navbar con acceso a: Experiencias, Configuración, (placeholder para otros módulos). |

### 📦 Definición de "Done" Sprint 1
- [ ] El remitente puede crear una experiencia desde cero.
- [ ] Puede configurar sus datos y los del destinatario.
- [ ] Puede publicar la experiencia (cambiar estado).
- [ ] Puede ver una lista de sus experiencias.
- [ ] Puede acceder a una vista previa por slug.
- [ ] Todo persiste en MariaDB.

---

## 🚀 Sprint 2: Contenidos y Archivos Multimedia
> **Objetivo:** El remitente puede crear los 4 tipos de contenido (Carta, Video, Reconocimiento, Cápsula del Tiempo) y subir archivos multimedia a cada uno via Cloudinary.

### Backend
| # | Tarea | Prioridad | Criterios de Aceptación |
|---|-------|-----------|------------------------|
| 2.1 | CRUD completo de `Content` | P0 | Endpoints: `/api/contents`. Campos: nombre, tipo (letter/video/recognition/time_capsule), orden, experiencia_id. |
| 2.2 | Relación Experience ↔ Content (1:N) | P0 | Validación: una experiencia puede tener múltiples contenidos. Mínimo 1 para publicar. |
| 2.3 | Ordenamiento de contenidos | P0 | Campo `order` numérico. Endpoint `PATCH /api/contents/reorder`. |
| 2.4 | Upload de archivos a Cloudinary | P0 | Endpoint `POST /api/files/upload`. Recibe multipart/form-data. Retorna URL pública y metadatos. |
| 2.5 | CRUD de metadatos de `File` en BD | P0 | Tabla `file` con: nombre original, nombre físico (UUID), tipo, formato, tamaño, url, orden, content_id. |
| 2.6 | Validaciones de archivos | P0 | Tipos permitidos: JPG, JPEG, PNG, WEBP, MP4, WEBM, MOV, MP3, WAV, PDF. Tamaño configurable por tipo. |
| 2.7 | Límites de archivos por contenido | P0 | Max: 20 imágenes, 5 videos, 5 PDFs, 5 audios. Validación en upload. |
| 2.8 | Reemplazo y eliminación de archivos | P0 | Al reemplazar: eliminar anterior de Cloudinary. Soft delete en BD. |
| 2.9 | Ordenamiento de archivos dentro de un contenido | P1 | Campo `order`. Endpoint para reordenar. |
| 2.10 | Eventos: `ContentCreated`, `ContentUpdated`, `FileUploaded`, `FileDeleted` | P1 | Eventos emitidos y escuchados correctamente. |
| 2.11 | Pruebas de integración para upload de archivos | P1 | Tests con mocks de Cloudinary. |

### Frontend
| # | Tarea | Prioridad | Criterios de Aceptación |
|---|-------|-----------|------------------------|
| 2.12 | Página de gestión de contenidos de una experiencia | P0 | Lista de contenidos con tipo, orden, acciones. Drag & drop o botones para reordenar. |
| 2.13 | Formulario de creación de contenido | P0 | Selección de tipo, nombre. Asociación automática a la experiencia activa. |
| 2.14 | Componente de upload de archivos | P0 | Drag & drop o input file. Preview de imagen/video. Barra de progreso. Validación visual de tipos/tamaños. |
| 2.15 | Galería/administrador de archivos por contenido | P0 | Muestra archivos subidos. Permite eliminar y reordenar. Preview funcional. |
| 2.16 | Vista previa de contenido con archivos | P1 | El remitente puede previsualizar cómo se ve el contenido (imagen, video player, PDF viewer). |
| 2.17 | Servicios con Signals para Contents y Files | P0 | Estado reactivo. Upload con feedback de progreso/error. |
| 2.18 | Restricciones visuales de límites | P1 | UI bloquea upload cuando se alcanza el límite por tipo. Muestra contador. |

### 📦 Definición de "Done" Sprint 2
- [ ] El remitente puede crear los 4 contenidos en una experiencia.
- [ ] Puede subir archivos a cada contenido respetando tipos y límites.
- [ ] Puede reordenar contenidos y archivos.
- [ ] Puede eliminar archivos (se borran de Cloudinary y BD).
- [ ] Los archivos se visualizan correctamente en el panel.

---

## 🚀 Sprint 3: Mensajes y Desafíos Interactivos
> **Objetivo:** Cada contenido puede tener un mensaje introductorio y un desafío de preguntas que el destinatario debe resolver para desbloquear el contenido.

### Backend
| # | Tarea | Prioridad | Criterios de Aceptación |
|---|-------|-----------|------------------------|
| 3.1 | CRUD completo de `Message` | P0 | Endpoints: `/api/messages`. Campos: título, texto (max 3000 chars, Unicode + emojis), tipo. Relación 0..1 con Content. |
| 3.2 | CRUD completo de `Challenge` | P0 | Endpoints: `/api/challenges`. Relación 0..1 con Content. Campos: tipo, descripción. |
| 3.3 | CRUD completo de `Question` | P0 | Endpoints: `/api/questions`. Relación 1:N con Challenge. Campos: enunciado, orden. |
| 3.4 | CRUD completo de `AnswerOption` | P0 | Endpoints: `/api/answer-options`. Relación 1:N con Question. Campos: texto, isCorrect (solo 1 por pregunta). |
| 3.5 | Validaciones de desafío | P0 | Mínimo 1 pregunta por desafío. Mínimo 2, máximo 5 opciones por pregunta. Exactamente 1 opción correcta. |
| 3.6 | Endpoint de resolución de desafío | P0 | `POST /api/challenges/:id/resolve`. Recibe array de respuestas. Valida secuencialmente. No revela respuesta correcta al fallar. |
| 3.7 | Lógica de progreso y desbloqueo | P0 | Si todas las respuestas son correctas → desafío superado. Contenido desbloqueado. Progreso guardado. |
| 3.8 | Reintentos ilimitados | P1 | El destinatario puede intentar las veces que quiera. El progreso se conserva mientras acierta. |
| 3.9 | Ordenamiento de preguntas y opciones | P1 | Campos `order`. Endpoints para reordenar. |
| 3.10 | Eventos: `ChallengeCompleted`, `QuestionAdded`, etc. | P1 | Eventos del dominio emitidos. |
| 3.11 | Pruebas de lógica de desafíos | P1 | Tests que validan flujo completo: crear desafío → responder mal → responder bien → desbloquear. |

### Frontend
| # | Tarea | Prioridad | Criterios de Aceptación |
|---|-------|-----------|------------------------|
| 3.12 | Editor de mensajes por contenido | P0 | Textarea con contador de caracteres. Preview del mensaje. Guardado automático o manual. |
| 3.13 | Constructor de desafíos | P0 | UI para crear/editar desafío. Agregar/eliminar preguntas. Agregar/eliminar opciones. Marcar opción correcta. |
| 3.14 | Ordenamiento drag & drop de preguntas y opciones | P1 | Reordenar visualmente. Persistir orden. |
| 3.15 | Simulador de desafío (vista remitente) | P1 | El remitente puede probar el desafío antes de publicar. |
| 3.16 | Servicios con Signals para Messages, Challenges, Questions, AnswerOptions | P0 | Estado reactivo. CRUD completo. |
| 3.17 | Integración en panel de contenidos | P0 | Desde la lista de contenidos, el remitente accede a "Configurar mensaje" y "Configurar desafío". |

### 📦 Definición de "Done" Sprint 3
- [ ] El remitente puede añadir un mensaje introductorio a cualquier contenido.
- [ ] Puede crear un desafío con preguntas y opciones de respuesta.
- [ ] Puede definir cuál opción es la correcta.
- [ ] Puede probar el desafío en modo simulación.
- [ ] La lógica de resolución valida respuestas y desbloquea contenido correctamente.

---

## 🚀 Sprint 4: Retos, Notificaciones y WhatsApp
> **Objetivo:** Implementar el sistema de retos (aceptación de condiciones), notificaciones al remitente, e integración con mensaje predefinido de WhatsApp.

### Backend
| # | Tarea | Prioridad | Criterios de Aceptación |
|---|-------|-----------|------------------------|
| 4.1 | CRUD completo de `Task` (Reto) | P0 | Endpoints: `/api/tasks`. Relación 0..1 con Content. Campos: contexto/descripción, estado (pending/accepted), fecha/hora de aceptación. |
| 4.2 | Endpoint de aceptación de reto | P0 | `POST /api/tasks/:id/accept`. Valida que esté pendiente. Registra fecha/hora. Cambia estado a `accepted`. Desbloquea contenido. |
| 4.3 | Endpoint de cancelación de reto | P1 | `POST /api/tasks/:id/cancel`. No registra modificación. Contenido permanece bloqueado. |
| 4.4 | Evento `TaskAccepted` | P0 | Emitido inmediatamente después de la aceptación. |
| 4.5 | CRUD de `Notification` | P0 | Endpoints: `/api/notifications`. Campos: evento origen, canal, estado, fecha, hora, leída (boolean). |
| 4.6 | Consumo de eventos por Notificaciones | P0 | Escucha `TaskAccepted` y `ExperienceCompleted`. Crea registro en BD. |
| 4.7 | Generación de enlace de WhatsApp predefinido | P0 | Servicio que genera URL de WhatsApp API (`https://wa.me/NUMERO?text=MENSAJE`) con mensaje dinámico. |
| 4.8 | Endpoint de notificaciones del remitente | P1 | `GET /api/notifications`. Filtrar por leídas/no leídas. `PATCH /api/notifications/:id/read`. |
| 4.9 | Reglas de notificación | P1 | Una notificación por evento. Historial permanente. Fallo en entrega no afecta flujo del destinatario. |
| 4.10 | Pruebas de flujo completo: reto aceptado → notificación creada | P1 | Test E2E del flujo. |

### Frontend
| # | Tarea | Prioridad | Criterios de Aceptación |
|---|-------|-----------|------------------------|
| 4.11 | Editor de retos por contenido | P0 | Formulario para crear/editar reto. Campo de descripción/contexto. |
| 4.12 | Panel de notificaciones del remitente | P0 | Lista de notificaciones con: tipo, fecha, estado (leída/no leída). Badge de no leídas. Marcar como leída. |
| 4.13 | Configuración de número de WhatsApp del remitente | P0 | Campo en configuración de remitente. Validación de formato telefónico. |
| 4.14 | Vista de reto para el destinatario (placeholder) | P1 | UI que muestra descripción del reto y botones Aceptar/Cancelar. Solo visual por ahora. |
| 4.15 | Servicios con Signals para Tasks y Notifications | P0 | Estado reactivo. CRUD completo. |
| 4.16 | Integración de retos en panel de contenidos | P0 | Desde contenido, acceso a "Configurar reto". |

### 📦 Definición de "Done" Sprint 4
- [ ] El remitente puede crear un reto asociado a un contenido.
- [ ] Puede configurar su número de WhatsApp.
- [ ] Cuando un reto es aceptado, se genera una notificación.
- [ ] El remitente ve un historial de notificaciones en su panel.
- [ ] El sistema genera el enlace de WhatsApp correctamente.

---

## 🚀 Sprint 5: Acceso Público y Navegación del Destinatario
> **Objetivo:** El destinatario puede acceder a la experiencia pública, recorrer los contenidos en orden, ver mensajes introductorios, resolver desafíos, aceptar retos, y completar la experiencia.

### Backend
| # | Tarea | Prioridad | Criterios de Aceptación |
|---|-------|-----------|------------------------|
| 5.1 | Endpoint público de experiencia por slug | P0 | `GET /api/public/experiences/:slug`. Solo experiencias publicadas (estado `ready` o superior). |
| 5.2 | Endpoint de contenidos públicos de una experiencia | P0 | `GET /api/public/experiences/:slug/contents`. Respeta orden definido. Filtra/oculta según desafíos/retos. |
| 5.3 | Lógica de control de acceso a contenidos | P0 | Si contenido tiene desafío no resuelto → bloqueado. Si tiene reto no aceptado → bloqueado. Si tiene fecha futura → bloqueado. |
| 5.4 | Endpoint de resolución de desafío (público) | P0 | `POST /api/public/challenges/:id/resolve`. No requiere auth. Valida respuestas. Guarda progreso en sesión/local. |
| 5.5 | Endpoint de aceptación de reto (público) | P0 | `POST /api/public/tasks/:id/accept`. No requiere auth. Registra aceptación. Emite evento. |
| 5.6 | Registro de apertura de experiencia | P1 | `POST /api/public/experiences/:slug/open`. Registra primera apertura. Emite `ExperienceOpened`. |
| 5.7 | Registro de visualización de contenido | P1 | `POST /api/public/contents/:id/view`. Marca contenido como visto. |
| 5.8 | Lógica de completitud de experiencia | P1 | Cuando todos los contenidos disponibles han sido vistos → estado `finished`. Emite `ExperienceCompleted`. |
| 5.9 | Navegación libre post-completitud | P1 | Una vez finalizada, el destinatario puede acceder a cualquier contenido sin restricciones de orden. |
| 5.10 | Manejo de experiencias no disponibles | P2 | Mensaje informativo amigable si la experiencia no existe o no está publicada. |
| 5.11 | Pruebas E2E del flujo completo del destinatario | P1 | Test automatizado: acceder → ver contenido 1 → resolver desafío → ver contenido 2 → aceptar reto → completar. |

### Frontend
| # | Tarea | Prioridad | Criterios de Aceptación |
|---|-------|-----------|------------------------|
| 5.12 | Página pública de experiencia (por slug) | P0 | URL: `/:slug`. Diseño elegante y responsive. Muestra info general: nombre, descripción, remitente, destinatario. |
| 5.13 | Menú principal de contenidos (vista destinatario) | P0 | Cards o lista con los 4 contenidos. Indicadores de estado: disponible, bloqueado, completado. |
| 5.14 | Pantalla de mensaje introductorio | P0 | Antes de mostrar el contenido, muestra el mensaje asociado con animación suave. Botón "Continuar". |
| 5.15 | Visualizador de contenidos | P0 | Según tipo: imagen (carta), reproductor de video, reconocimiento (diseño especial), cápsula del tiempo. |
| 5.16 | Pantalla de desafío interactivo | P0 | Muestra preguntas secuencialmente. Opciones clickeables. Feedback visual de acierto/error. Barra de progreso. |
| 5.17 | Pantalla de reto | P0 | Muestra descripción del reto. Botones "Aceptar reto" / "Aún no estoy listo". |
| 5.18 | Estados de bloqueo visual | P0 | Icono de candado, mensaje motivador, indicación de qué se necesita para desbloquear. |
| 5.19 | Pantalla de experiencia completada | P1 | Mensaje de felicitación. Resumen de lo recorrido. Opción de re-navegar libremente. |
| 5.20 | Animaciones y transiciones | P2 | Transiciones suaves entre secciones. Animaciones de desbloqueo. |
| 5.21 | Servicio de estado de sesión del destinatario | P1 | Signals que rastrean: contenidos vistos, desafíos resueltos, retos aceptados, progreso general. |

### 📦 Definición de "Done" Sprint 5
- [ ] El destinatario accede a la experiencia por URL/slug.
- [ ] Ve el menú con los 4 contenidos.
- [ ] Los contenidos bloqueados muestran indicador y requisito.
- [ ] Puede resolver un desafío y desbloquear contenido.
- [ ] Puede aceptar un reto y desbloquear contenido.
- [ ] Recorre los contenidos en orden.
- [ ] Al completar todo, ve pantalla de finalización.
- [ ] Puede navegar libremente después de completar.

---

## 🚀 Sprint 6: Home, QR, Compartir y Despliegue
> **Objetivo:** Página de inicio profesional, generación de código QR, funcionalidad de compartir, optimizaciones finales y despliegue público.

### Backend
| # | Tarea | Prioridad | Criterios de Aceptación |
|---|-------|-----------|------------------------|
| 6.1 | Endpoint de generación de código QR | P0 | `POST /api/experiences/:id/qr`. Genera imagen QR con URL pública de la experiencia. Retorna URL de la imagen. |
| 6.2 | Endpoint de compartir contenido | P0 | `GET /api/public/contents/:id/share`. Genera metadatos Open Graph (title, description, image) para compartir en redes. |
| 6.3 | Metadata dinámica para SEO | P1 | Tags `og:title`, `og:description`, `og:image` configurables por experiencia. |
| 6.4 | Optimización de consultas públicas | P1 | Queries con joins eficientes. Índices en slug, estado, content_id. |
| 6.5 | Configuración de producción | P0 | Variables de entorno `.env.production`. CORS configurado para dominio de Vercel. |
| 6.6 | Health check endpoint | P2 | `GET /api/health`. Verifica BD y servicios críticos. |

### Frontend
| # | Tarea | Prioridad | Criterios de Aceptación |
|---|-------|-----------|------------------------|
| 6.7 | Página Home de presentación | P0 | Diseño atractivo, responsive. Explica el propósito de la plataforma. CTA a configuración. |
| 6.8 | Generador de código QR en panel del remitente | P0 | Botón "Generar QR". Muestra QR en modal. Opción de descargar PNG/SVG. URL pública visible. |
| 6.9 | Funcionalidad de compartir contenido | P0 | Botón "Compartir" en cada contenido (vista destinatario). Usa Web Share API o fallback a copiar enlace. |
| 6.10 | Página de compartir contenido individual | P1 | URL dedicada `/share/:contentId` que muestra preview del contenido con metadatos sociales. |
| 6.11 | Optimizaciones responsive | P0 | Funciona perfectamente en móvil (principal acceso por QR) y desktop. |
| 6.12 | Animaciones de entrada y microinteracciones | P2 | Animaciones en home, transiciones entre pantallas, feedback visual en botones. |
| 6.13 | Página 404 personalizada | P1 | Diseño amigable para experiencias no encontradas. |
| 6.14 | Loading states y skeletons | P1 | Estados de carga elegantes en todas las pantallas. |
| 6.15 | Despliegue en Vercel (Frontend) | P0 | Build exitoso. URL pública funcional. Variables de entorno configuradas. |
| 6.16 | Despliegue del Backend | P0 | Servidor ejecutándose en producción. HTTPS activo. BD conectada. |
| 6.17 | Pruebas funcionales end-to-end manuales | P0 | Checklist completo de todos los RF ejecutado y validado. |
| 6.18 | Documentación de deploy y operación | P1 | Guía de despliegue en `/docs/`. Instrucciones de rollback. |

### 📦 Definición de "Done" Sprint 6 (Proyecto Completo)
- [ ] Página Home pública y atractiva.
- [ ] El remitente puede generar y descargar el código QR de su experiencia.
- [ ] El destinatario escanea el QR y accede a la experiencia.
- [ ] Puede compartir contenidos individuales.
- [ ] Todo el flujo funciona en móvil.
- [ ] Frontend desplegado en Vercel.
- [ ] Backend desplegado y accesible.
- [ ] Aplicación completamente funcional y lista para usar.

---

## 📈 Métricas de Éxito por Sprint

| Sprint | Métrica Clave |
|--------|---------------|
| 0 | Tiempo de setup < 30 min para nuevo dev. Tests pasando. |
| 1 | CRUD funcional de experiencia de punta a punta. |
| 2 | Upload de archivo > 5MB exitoso en < 3 segundos. |
| 3 | Desafío resuelto correctamente en flujo de prueba. |
| 4 | Notificación generada < 500ms después de aceptar reto. |
| 5 | Flujo completo del destinatario ejecutado sin errores. |
| 6 | Lighthouse score > 80 en performance y accesibilidad. |

---

## 🔄 Backlog General (No asignado a Sprint específico)

| # | Tarea | Prioridad | Notas |
|---|-------|-----------|-------|
| BG.1 | Autenticación JWT y roles | P3 | Fuera del alcance del MVP. Documentación técnica lo menciona pero el MVP no requiere auth. |
| BG.2 | Panel administrativo multiusuario | P3 | Fuera del alcance. |
| BG.3 | API oficial de WhatsApp (Business) | P3 | MVP usa enlaces wa.me. |
| BG.4 | Galerías con múltiples archivos por contenido | P2 | Arquitectura lista, pero MVP usa 1 archivo para Carta/Video/Reconocimiento. |
| BG.5 | Soporte para múltiples destinatarios | P3 | Arquitectura permite N:N, pero MVP es 1:1. |
| BG.6 | Estadísticas y analytics | P3 | Fuera del alcance. |
| BG.7 | Temas personalizables por experiencia | P2 | Mejora visual post-MVP. |
| BG.8 | Internacionalización (i18n) | P3 | Todo en español para v1.0. |
| BG.9 | PWA (Progressive Web App) | P2 | Instalable en móvil. Bueno para acceso por QR. |
| BG.10 | Dockerización del stack completo | P2 | Facilita desarrollo local. |

---

## 📝 Notas para el Equipo de Desarrollo

1. **Cada Sprint es una funcionalidad completa:** No se mergea a `develop` hasta que todo el flujo de ese sprint funciona de punta a punta (backend + frontend + BD).
2. **Sprint 0 es sagrado:** No se avanza a Sprint 1 sin tener la arquitectura base sólida. Es mejor invertir 2-3 días extra en setup que refactorizar después.
3. **Tests desde el día 1:** Cada endpoint nuevo debe tener al menos su test de integración. Cada servicio de Angular debe tener test unitario.
4. **Documentar mientras se codea:** Swagger se actualiza automáticamente, pero los flujos de negocio complejos (desafíos, retos) requieren documentación adicional en `/docs/`.
5. **MVP = 1 experiencia, 1 remitente, 1 destinatario:** No sobre-ingenierizar para casos multiusuario que vienen en v2.0.
6. **El destinatario no se autentica:** Todo el acceso público es stateless o basado en sessionStorage/localStorage para progreso.
7. **Cloudinary es nuestro almacenamiento:** Nunca guardar archivos físicos en el servidor ni en la BD.
8. **Commit conventions:** Usar Conventional Commits en inglés. Ej: `feat(experiences): add slug generation logic`.

---

*Documento generado para el proyecto de Experiencias Digitales Personalizadas.*
*Versión del backlog: 1.0 | Fecha: 2026-07-24*
