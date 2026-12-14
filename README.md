# Akun Eventos

**Una plataforma, múltiples organizadores, infinitos destinos.**

## Descripción

Akun Eventos es una plataforma web orientada a la publicación, administración y gestión de eventos, diseñada para permitir que múltiples organizadores puedan gestionar sus propias actividades desde un mismo sistema.

El nombre **Akun** está inspirado en el término mapuche que, según la investigación realizada para el proyecto, significa «llegar».

Este significado representa la esencia de la plataforma: conectar a las personas con aquellos eventos a los que desean llegar, vivir experiencias significativas y formar parte de momentos especiales.

A diferencia de las plataformas tradicionales administradas por un único organizador, Akun Eventos propone un entorno multi-organizador en el que diferentes usuarios puedan registrarse, crear sus perfiles y administrar sus propios eventos de manera independiente.

## Filosofía del proyecto

Creemos que detrás de cada evento existe una experiencia que alguien espera vivir.

Puede ser un recital, una conferencia, una celebración, un encuentro deportivo o cualquier actividad que reúna personas alrededor de un interés compartido.

Akun Eventos nace con la idea de facilitar ese encuentro: que los organizadores puedan compartir sus propuestas y que las personas puedan encontrar y llegar a esos eventos que tanto desean.

**Akun: llegar. Llegar a una experiencia, a un encuentro, a un momento especial.**

## Tecnologías utilizadas

- **Node.js:** entorno de ejecución de JavaScript.
- **Express.js:** framework para el desarrollo de la API REST.
- **JavaScript (ES Modules):** sistema de módulos utilizado en el proyecto.
- **MongoDB Atlas:** base de datos MongoDB alojada en la nube.
- **Mongoose:** ODM utilizado para definir modelos y realizar operaciones con MongoDB.
- **bcrypt:** biblioteca utilizada para generar hashes seguros de las contraseñas de los usuarios.
- **jsonwebtoken:** biblioteca utilizada para generar y verificar tokens JWT.
- **Passport.js:** middleware de autenticación que centraliza la ejecución de estrategias.
- **passport-local:** estrategias de registro e inicio de sesión mediante email y contraseña.
- **passport-jwt:** estrategia de autenticación mediante JWT extraído de una cookie.
- **cookie-parser:** middleware para interpretar cookies de las solicitudes HTTP.
- **dotenv:** gestión de variables de entorno.
- **CORS:** middleware para configurar el acceso desde otros orígenes.

## Estructura del proyecto

```text
plataforma-eventos/
├── src/
│   ├── app.js
│   ├── server.js
│   │
│   ├── config/
│   │   ├── cookie.config.js
│   │   ├── database.config.js
│   │   ├── env.config.js
│   │   └── passport.config.js
│   │
│   ├── controllers/
│   │   ├── health.controller.js
│   │   ├── events.controller.js
│   │   ├── sessions.controller.js
│   │   ├── inscriptions.controller.js
│   │   └── users.controller.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Event.js
│   │   └── Inscription.js
│   │
│   ├── routes/
│   │   ├── health.router.js
│   │   ├── events.router.js
│   │   ├── sessions.router.js
│   │   ├── inscriptions.router.js
│   │   └── users.router.js
│   │
│   ├── services/
│   │   ├── users.service.js
│   │   ├── events.service.js
│   │   └── inscriptions.service.js
│   │
│   ├── repositories/
│   │   ├── users.repository.js
│   │   ├── events.repository.js
│   │   └── inscriptions.repository.js
│   │
│   ├── dao/
│   │   ├── users.dao.js
│   │   ├── events.dao.js
│   │   └── inscriptions.dao.js
│   │
│   ├── middlewares/
│   │   ├── passport.middleware.js
│   │   ├── authorization.middleware.js
│   │   ├── errorHandler.middleware.js
│   │   └── notFound.middleware.js
│   │
│   ├── utils/
│   │   ├── AppError.js
│   │   ├── jwt.js
│   │   ├── password.utils.js
│   │   └── transaction.utils.js
│   │
│   └── validations/
│       ├── users.validation.js
│       ├── inscriptions.validation.js
│       └── events.validation.js
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Arquitectura

El proyecto utiliza una estructura modular que separa las responsabilidades de la aplicación:

- **Routes:** definición de los endpoints y asociación con sus controladores.
- **Controllers:** recepción de solicitudes y generación de respuestas HTTP.
- **Services:** capa destinada a la lógica de negocio.
- **Repositories:** abstracción del acceso a los datos.
- **DAO:** operaciones de acceso a la base de datos.
- **Models:** definición de las entidades principales del sistema.
- **Middlewares:** procesamiento y validación de solicitudes, ejecución de estrategias de Passport, autorización por roles y manejo de errores.
- **Config:** configuración general de la aplicación, conexión a MongoDB, cookies de autenticación y estrategias de Passport.
- **Validations:** validación y normalización de los datos recibidos.
- **Utils:** funciones reutilizables para contraseñas, JWT, errores personalizados y transacciones de MongoDB.

## Endpoints disponibles

Actualmente, la API cuenta con los siguientes endpoints:

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/health` | Verifica el estado del servidor. |
| GET | `/api/events` | Consulta pública de eventos publicados. |
| POST | `/api/events` | Crea un evento (organizador o administrador). |
| PUT | `/api/events/:id` | Actualiza un evento (organizador propietario o administrador). |
| PATCH | `/api/events/:id/cancel` | Cancela un evento y sus inscripciones activas (organizador propietario o administrador). |
| GET | `/api/sessions` | Ruta inicial del recurso de sesiones. |
| POST | `/api/sessions/register` | Registra un nuevo usuario mediante la estrategia `register` de Passport, con validación de datos y contraseña protegida mediante bcrypt. |
| POST | `/api/sessions/login` | Inicia sesión mediante la estrategia `login` y establece la cookie JWT. |
| GET | `/api/sessions/current` | Consulta el usuario autenticado mediante la estrategia `current` y una cookie JWT válida. |
| POST | `/api/sessions/logout` | Cierra la sesión y elimina la cookie del cliente. |
| GET | `/api/inscriptions` | Consulta las inscripciones propias (administrador: todas). Requiere autenticación. |
| GET | `/api/inscriptions/:id` | Consulta una inscripción por su identificador (propietario o administrador). |
| POST | `/api/inscriptions` | Crea o reactiva una inscripción propia (usuario autenticado de cualquier rol). |
| PATCH | `/api/inscriptions/:id/cancel` | Cancela una inscripción y libera sus entradas (propietario o administrador). |
| GET | `/api/users` | Lista los usuarios sin contraseñas (solo administrador). |

### Ejemplos de respuestas

**GET `/api/health`**

```json
{
  "status": "ok",
  "message": "Servidor activo"
}
```

**GET `/api/events`**

```json
{
  "status": "success",
  "message": "Eventos obtenidos correctamente",
  "payload": []
}
```

**GET `/api/sessions`**

```json
{
  "status": "success",
  "message": "Ruta de sesiones preparada"
}
```

## Registro seguro de usuarios

La plataforma permite registrar nuevos usuarios mediante la estrategia `register` de Passport y un endpoint público que valida los datos recibidos, protege las contraseñas y almacena la información en MongoDB Atlas.

**Endpoint:**

`POST /api/sessions/register`

### Datos requeridos

La solicitud debe enviarse utilizando el formato JSON.

```json
{
  "first_name": "Ana",
  "last_name": "Pérez",
  "email": "Ana@Mail.com ",
  "password": "Secreta123"
}
```

**Campos obligatorios:**

- `first_name`: nombre del usuario.
- `last_name`: apellido del usuario.
- `email`: correo electrónico del usuario.
- `password`: contraseña del usuario. Sus restricciones se detallan en las validaciones.

**Formato de los campos:**

El endpoint `POST /api/sessions/register` recibe los campos `first_name` y `last_name` utilizando la convención **snake_case**.

Internamente, el modelo `User` de Mongoose utiliza `firstName` y `lastName`, siguiendo la convención **camelCase**.

La conversión se realiza en `src/validations/users.validation.js`, utilizado por la capa de servicios antes de guardar el usuario en MongoDB.

### Validaciones implementadas

El registro de usuarios incluye las siguientes validaciones:

- Comprobación de los campos obligatorios.
- Validación del formato del correo electrónico.
- Normalización del email mediante eliminación de espacios exteriores y conversión a minúsculas.
- Validación de una contraseña de al menos 8 caracteres.
- Rechazo de contraseñas compuestas únicamente por espacios.
- Límite máximo de 72 bytes en UTF-8 para evitar el truncamiento de contraseñas por bcrypt.
- Eliminación de espacios exteriores en el nombre y apellido.
- Verificación de correos electrónicos previamente registrados.
- Prevención de duplicados mediante un índice único en MongoDB.
- Asignación automática del rol `user`, sin permitir que el cliente establezca roles privilegiados.

### Seguridad de las contraseñas

Las contraseñas se procesan utilizando la biblioteca `bcrypt` antes de almacenarse en MongoDB.

El proceso de registro genera un hash de la contraseña mediante una función reutilizable ubicada en `src/utils/password.utils.js`.

El hash se genera con un factor de coste de 10. El límite de 72 bytes se aplica a los nuevos registros; el inicio de sesión conserva la compatibilidad con usuarios existentes. Las contraseñas no se recortan ni se normalizan antes de generar el hash.

La contraseña original nunca se almacena directamente en la base de datos mediante el endpoint de registro.

Además, la respuesta del endpoint excluye tanto la contraseña original como su hash.

### Respuesta exitosa

Cuando el registro se realiza correctamente, el servidor responde con el código HTTP `201 Created`.

```json
{
  "status": "success",
  "payload": {
    "id": "IDENTIFICADOR_GENERADO_POR_MONGODB",
    "first_name": "Ana",
    "last_name": "Pérez",
    "email": "ana@mail.com",
    "role": "user"
  }
}
```

### Manejo de errores del registro

| Código HTTP | Situación | Mensaje |
|---|---|---|
| 400 | Faltan campos obligatorios | Faltan campos obligatorios |
| 400 | Formato de email incorrecto | El formato del correo electrónico no es válido |
| 400 | Contraseña demasiado corta | La contraseña debe tener al menos 8 caracteres |
| 400 | Contraseña superior a 72 bytes | La contraseña no puede superar los 72 bytes |
| 409 | Email previamente registrado | El email ya está registrado |
| 500 | Error interno del servidor | Mensaje genérico de error interno |

**Ejemplo de respuesta con error:**

```json
{
  "status": "error",
  "message": "El email ya está registrado"
}
```

## Autenticación de usuarios con Passport.js y JWT

### Integración de Passport.js

Passport se inicializa en `src/app.js` mediante `initializePassport()` y `passport.initialize()`, después de los middlewares de lectura de JSON y cookies y antes de las rutas. Las estrategias se definen de forma centralizada en `src/config/passport.config.js`.

| Estrategia | Implementación | Responsabilidad |
|---|---|---|
| `register` | `LocalStrategy` | Delegar el registro seguro al servicio de usuarios. |
| `login` | `LocalStrategy` | Delegar la validación de credenciales al servicio de usuarios. |
| `current` | `JWTStrategy` | Extraer y verificar el JWT de la cookie `currentUser`. |

El middleware reutilizable `src/middlewares/passport.middleware.js` ejecuta `passport.authenticate` con `session: false`, asigna el usuario a `req.user` mediante un callback personalizado y deriva los errores al manejador global con mensajes en español. No se utilizan sesiones de servidor ni `express-session`.

Las estrategias locales utilizan los campos `email` y `password` y delegan únicamente los datos del cuerpo de la solicitud al servicio. La lógica de negocio permanece en `users.service.js`, sin duplicarse en las estrategias. En el registro, el servicio valida los datos, genera el hash y persiste el usuario a través del repositorio, DAO y modelo; el controlador recibe los datos públicos en `req.user` y responde con HTTP 201. El controlador de sesiones conserva la responsabilidad de generar las respuestas HTTP y, en el login, de firmar el JWT y establecer la cookie.

La integración mantiene los endpoints, los códigos HTTP y las estructuras de respuesta existentes. La configuración centralizada permite incorporar en el futuro estrategias de proveedores externos, como Google o GitHub, sin modificar la inicialización de Passport en `app.js`. Estos proveedores todavía no están implementados.

### Autenticación mediante JWT

El JWT contiene los datos `id`, `email` y `role`, además de las marcas temporales del token. El token se envía en la cookie `currentUser`, configurada como `httpOnly`, `sameSite: lax`, con `path: /`, una expiración sincronizada con la del JWT (una hora por defecto) y con `secure` habilitado en producción. La configuración se centraliza en `src/config/cookie.config.js`. La utilidad `src/utils/jwt.js` centraliza la firma y verificación mediante HS256.

### Iniciar sesión

**`POST /api/sessions/login`**

Ejemplo de solicitud JSON:

```json
{
  "email": "ana@mail.com",
  "password": "Secreta123"
}
```

Respuesta exitosa (`200 OK`):

```json
{
  "status": "success",
  "message": "Login correcto"
}
```

La estrategia `login` valida las credenciales mediante el servicio de usuarios, que consulta el repositorio y compara la contraseña con el hash almacenado utilizando bcrypt. El controlador recibe `req.user`, genera el JWT y configura la cookie con la expiración del token.

La respuesta incluye una cabecera `Set-Cookie` para `currentUser`. Si el correo no existe o la contraseña es incorrecta, el servidor responde `401 Unauthorized` con el mismo mensaje genérico:

```json
{
  "status": "error",
  "message": "Credenciales inválidas"
}
```

### Consultar el usuario autenticado

**`GET /api/sessions/current`**

El cliente debe enviar la cookie `currentUser` recibida en el inicio de sesión. La estrategia `current` extrae el token exclusivamente de esa cookie, verifica su firma HS256 y su expiración, y comprueba que incluya un identificador y email no vacíos, un rol admitido y una expiración numérica finita. No acepta un token enviado únicamente mediante el encabezado `Authorization: Bearer`. No consulta MongoDB: los datos del usuario proceden del JWT, por lo que los cambios posteriores de rol no se reflejan hasta renovar el token. Ejemplo de respuesta exitosa (`200 OK`):

```json
{
  "status": "success",
  "payload": {
    "id": "IDENTIFICADOR_DEL_USUARIO",
    "email": "ana@mail.com",
    "role": "user"
  }
}
```

La respuesta no incluye la contraseña ni su hash. Si la cookie falta, el token es inválido o ha expirado, responde `401 Unauthorized`:

```json
{
  "status": "error",
  "message": "No autenticado"
}
```

### Cerrar sesión

**`POST /api/sessions/logout`**

Respuesta exitosa (`200 OK`):

```json
{
  "status": "success",
  "message": "Sesión cerrada"
}
```

El servidor envía una instrucción para borrar la cookie `currentUser` del cliente. Esto **no revoca por sí solo** un JWT que ya se haya copiado: el token sigue siendo criptográficamente válido hasta su vencimiento, salvo que se implemente un mecanismo adicional de revocación.

El cierre de sesión conserva su controlador original y no requiere una estrategia de Passport.

## Autorización por roles

El modelo `User` admite tres roles: `user` (usuario), `organizer` (organizador) y `admin` (administrador). El registro público asigna siempre `user`, independientemente del rol enviado por el cliente. Actualmente no existe un endpoint para cambiar roles; durante las pruebas se asignaron los roles privilegiados directamente en MongoDB Atlas.

### Matriz de permisos

| Operación | Sin sesión | user | organizer | admin |
|---|---|---|---|---|
| Consultar eventos publicados | Sí | Sí | Sí | Sí |
| Consultar la sesión actual | No | Sí | Sí | Sí |
| Crear eventos | No | No | Sí | Sí |
| Actualizar o cancelar eventos propios | No | No | Sí | Sí |
| Actualizar o cancelar eventos ajenos | No | No | No | Sí |
| Listar usuarios | No | No | No | Sí |
| Listar inscripciones propias | No | Sí | Sí | Sí |
| Listar todas las inscripciones | No | No | No | Sí |
| Consultar una inscripción propia por ID | No | Sí | Sí | Sí |
| Consultar una inscripción ajena por ID | No | No | No | Sí |
| Crear o reactivar una inscripción propia | No | Sí | Sí | Sí |
| Crear o reactivar una inscripción a nombre de terceros | No | No | No | No |
| Cancelar una inscripción propia | No | Sí | Sí | Sí |
| Cancelar una inscripción ajena | No | No | No | Sí |

### Middleware de autorización

El middleware `authorizeRoles(...allowedRoles)`, ubicado en `src/middlewares/authorization.middleware.js`, verifica el rol de `req.user`. En las rutas protegidas se ejecuta después de `passportAuthenticate('current')`. La autenticación identifica al usuario; la autorización determina si puede realizar la operación solicitada. El control de propiedad de los eventos se aplica adicionalmente en el servicio y en las condiciones de actualización de MongoDB.

- `401 Unauthorized`: no existe una autenticación válida. La respuesta utiliza el mensaje `No autenticado`, mostrado en la sección de autenticación.
- `403 Forbidden`: el usuario está autenticado, pero no posee el rol o la propiedad requeridos.

```json
{
  "status": "error",
  "message": "No tenés permisos para realizar esta acción"
}
```

Los permisos se obtienen del JWT, según las limitaciones descritas en la estrategia `current`. Un cambio de rol o la eliminación de un usuario en MongoDB no invalida automáticamente un token vigente.

## Gestión de eventos

### Consulta pública

`GET /api/events` devuelve exclusivamente eventos con estado `published`, sin requerir autenticación. Los eventos en borrador (`draft`) o cancelados (`cancelled`) no aparecen en el listado.

### Creación de eventos

`POST /api/events` requiere una sesión válida y el rol `organizer` o `admin`.

Ejemplo de solicitud JSON:

```json
{
  "title": "Congreso Tech 2027",
  "description": "Encuentro de tecnología e innovación",
  "date": "2027-04-15T18:00:00.000Z",
  "location": "La Plata, Buenos Aires",
  "capacity": 150,
  "category": "Tecnología",
  "status": "published"
}
```

- Los campos de texto obligatorios deben ser cadenas no vacías y se eliminan sus espacios exteriores.
- La fecha debe ser una cadena interpretable como fecha válida y la capacidad un entero mayor o igual a 1.
- El estado inicial puede ser `draft` (por defecto) o `published`.
- El organizador se obtiene de `req.user.id` y las entradas reservadas (`reservedTickets`) se inicializan en cero. Los valores enviados por el cliente para estos campos no se utilizan.

La respuesta exitosa es `201 Created`, con `status: "success"`, el mensaje `Evento creado correctamente` y el evento creado en `payload`. Los eventos conservan el identificador `_id` de MongoDB en sus respuestas.

### Actualización de eventos

`PUT /api/events/:id` permite actualizar parcialmente un evento. Los organizadores solo pueden modificar sus propios eventos; los administradores pueden modificar cualquier evento no cancelado.

Ejemplo de solicitud JSON:

```json
{
  "title": "Congreso Tech 2027 - Actualizado",
  "capacity": 200
}
```

Se admiten los campos `title`, `description`, `date`, `location`, `capacity`, `category` y `status`. Se ignoran los campos no permitidos, incluidos el organizador y las entradas reservadas. Debe proporcionarse al menos un campo válido para actualizar.

La capacidad no puede ser inferior a las entradas reservadas. Un evento con reservas no puede volver al estado `draft`, y el estado `cancelled` solo se establece mediante la operación específica de cancelación. Las condiciones de actualización del DAO refuerzan estas restricciones frente a operaciones concurrentes.

La respuesta exitosa es `200 OK`, con el mensaje `Evento actualizado correctamente` y el evento actualizado en `payload`.

### Cancelación lógica de eventos

`PATCH /api/events/:id/cancel` aplica los mismos permisos de propiedad que la actualización y no requiere un cuerpo de solicitud.

La operación se ejecuta dentro de una transacción de MongoDB mediante `executeTransaction`:

- Cambia el estado del evento a `cancelled`, sin eliminar físicamente el documento.
- Establece `reservedTickets` en cero.
- Cancela todas las inscripciones activas (`pending` y `confirmed`) asociadas al evento.

La respuesta exitosa es `200 OK`, con el mensaje `Evento cancelado correctamente`. El objeto `payload` contiene `event` (el evento cancelado) y `cancelledInscriptions` (cantidad de inscripciones modificadas).

Los eventos cancelados no pueden modificarse ni admitir nuevas inscripciones o reactivaciones. No existe una ruta pública de eliminación física de eventos.

### Errores de gestión de eventos

| Código HTTP | Situación |
|---|---|
| 400 | Identificador inválido, datos incorrectos o ausencia de campos permitidos. |
| 401 | Falta una autenticación válida. |
| 403 | Rol no autorizado o intento de gestionar un evento ajeno como organizador. |
| 404 | Evento inexistente. |
| 409 | Evento cancelado, capacidad incompatible con reservas, cambio a borrador con reservas o conflicto durante la operación. |

Las validaciones de entrada se centralizan en `src/validations/events.validation.js` y las reglas de negocio en `src/services/events.service.js`.

## Administración de usuarios

`GET /api/users` requiere autenticación y el rol `admin`. El servicio de usuarios selecciona explícitamente los campos públicos de cada usuario, sin devolver contraseñas ni hashes.

Ejemplo de respuesta (`200 OK`):

```json
{
  "status": "success",
  "message": "Usuarios obtenidos correctamente",
  "payload": [
    {
      "id": "IDENTIFICADOR_DEL_USUARIO",
      "first_name": "Ana",
      "last_name": "Pérez",
      "email": "ana@mail.com",
      "role": "user"
    }
  ]
}
```

El listado no incluye paginación en esta etapa. Las solicitudes sin autenticación reciben 401 y las realizadas por usuarios u organizadores reciben 403.

## Gestión de inscripciones

El módulo permite consultar, crear, reactivar y cancelar inscripciones a eventos publicados.

- Cada usuario puede tener una única inscripción por evento.
- La cantidad de entradas por inscripción debe ser un número entero entre 1 y 4.
- Las inscripciones pendientes reservan entradas desde su creación.
- La cancelación libera las entradas reservadas.
- Una inscripción cancelada puede reactivarse reutilizando el registro existente.
- La reserva de entradas utiliza operaciones atómicas y las operaciones de inscripción se ejecutan mediante transacciones de MongoDB, centralizadas en `src/utils/transaction.utils.js`.
- Las validaciones de entrada se encuentran en `src/validations/inscriptions.validation.js`.

### Autenticación, autorización y control de propiedad

Las cuatro rutas de inscripciones requieren una sesión válida mediante `passportAuthenticate('current')` y utilizan `authorizeRoles('user', 'organizer', 'admin')`. El control de propiedad se aplica en `src/services/inscriptions.service.js`.

- `GET /api/inscriptions`: los usuarios y organizadores consultan únicamente sus propias inscripciones; los administradores pueden consultar todas. El filtro se aplica en la consulta a MongoDB a través del repositorio y el DAO.
- `GET /api/inscriptions/:id`: solo el propietario o un administrador puede consultar la inscripción.
- `POST /api/inscriptions`: el propietario se obtiene exclusivamente de `req.user.id`. Si el cliente envía un campo `user` diferente del identificador autenticado, la solicitud se rechaza con 403. Esta restricción también se aplica a los administradores y a las reactivaciones.
- `PATCH /api/inscriptions/:id/cancel`: solo el propietario o un administrador puede cancelar la inscripción. El control de propiedad se realiza antes de validar su estado y modificar las reservas.

El rol `organizer` no otorga acceso a las inscripciones ajenas, incluso cuando corresponden a eventos propios.

### Creación y reactivación de inscripciones

Ejemplo de solicitud JSON para `POST /api/inscriptions`:

```json
{
  "event": "IDENTIFICADOR_DEL_EVENTO",
  "quantity": 2
}
```

El campo `quantity` es opcional y su valor predeterminado es 1. No es necesario enviar el campo `user`. La creación y la reactivación devuelven `201 Created`; la reactivación conserva el identificador del registro original. Las consultas y la cancelación exitosa devuelven `200 OK`.

### Errores de gestión de inscripciones

| Código HTTP | Situación |
|---|---|
| 400 | Datos de creación inválidos o identificador inválido al cancelar. |
| 401 | Falta una autenticación válida. |
| 403 | Rol no autorizado, intento de suplantación de identidad o acceso a una inscripción ajena sin permisos. |
| 404 | Recurso inexistente o identificador inválido al consultar una inscripción por ID. |
| 409 | Inscripción activa duplicada, inscripción ya cancelada, evento no publicado o capacidad insuficiente. |

## Manejo centralizado de errores

La clase `AppError` permite generar errores personalizados con su código HTTP. El middleware `notFound` deriva las rutas inexistentes al manejador global `errorHandler`, que construye las respuestas de error.

El manejador contempla errores de validación y conversión de Mongoose, registros duplicados y solicitudes con JSON mal formado. Los errores internos del servidor (HTTP 500 y superiores) se registran en la terminal y devuelven un mensaje genérico al cliente, evitando trazas extensas para errores controlados como 401.

## Requisitos previos

Para ejecutar el proyecto necesitás tener instalado:

- Node.js
- npm
- Git

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/Shaihueque/BackEnd-Plataforma-Eventos.git
```

Ingresar al directorio:

```bash
cd BackEnd-Plataforma-Eventos
```

Instalar las dependencias:

```bash
npm install
```

## Variables de entorno

El proyecto utiliza variables de entorno para configurar el servidor, la conexión a MongoDB Atlas y la autenticación JWT. Passport reutiliza las variables existentes, sin requerir nuevas credenciales de configuración.

Crear un archivo `.env` en la raíz del proyecto tomando como referencia `.env.example`.

```env
PORT=3000
NODE_ENV=development
MONGO_URL=
JWT_SECRET=
JWT_EXPIRES_IN=1h
```

- **PORT:** puerto en el que se ejecuta el servidor.
- **NODE_ENV:** entorno de ejecución de la aplicación.
- **MONGO_URL:** cadena de conexión a MongoDB Atlas, incluyendo el nombre de la base de datos.
- **JWT_SECRET:** clave secreta utilizada para firmar y verificar los JWT.
- **JWT_EXPIRES_IN:** duración de los tokens JWT (por defecto, `1h`).

`JWT_SECRET` es obligatorio y debe ser una clave segura. El archivo `.env` debe mantenerse fuera del repositorio.

## Ejecución

Iniciar el servidor en modo desarrollo:

```bash
npm run dev
```

Iniciar el servidor:

```bash
npm start
```

Por defecto, la aplicación utiliza el puerto `3000`.

## Verificación funcional con Postman

Se realizaron pruebas manuales durante el desarrollo, la integración de Passport.js y la incorporación de la autorización por roles.

| Módulo | Operación | Resultado HTTP |
|---|---|---|
| Registro | Datos válidos | 201 Created |
| Registro | Email con mayúsculas y espacios exteriores | 201 Created, email normalizado |
| Registro | Intento de asignar rol `admin` | 201 Created, rol `user` |
| Registro | Campos faltantes, email inválido o contraseña corta | 400 Bad Request |
| Registro | Contraseña de más de 72 bytes o solo espacios | 400 Bad Request |
| Registro | Contraseña de exactamente 72 bytes | 201 Created |
| Registro | Credenciales únicamente por query | 400 Bad Request |
| Registro | Email duplicado | 409 Conflict |
| Login | Credenciales válidas, incluido un usuario anterior a los cambios | 200 OK |
| Login | Contraseña incorrecta, usuario inexistente o credenciales faltantes | 401 Unauthorized |
| Current | Cookie y JWT válidos | 200 OK |
| Current | Sin cookie, JWT manipulado o expirado | 401 Unauthorized |
| Logout | Cierre de sesión | 200 OK |
| Current | Después del logout | 401 Unauthorized |
| API | Estado del servidor, consulta de eventos e inscripciones (estas últimas con sesión válida) | 200 OK |
| API | JSON mal formado | 400 Bad Request |
| API | Ruta inexistente | 404 Not Found |

También se realizaron comprobaciones manuales de creación, cancelación y reactivación de inscripciones, así como del control de capacidad y la reserva y liberación de entradas.

Se confirmaron los mensajes de error en español para las siete verificaciones finales de autenticación y registro. Las consultas finales de salud, eventos e inscripciones se verificaron por su código HTTP.

### Pruebas de autorización y gestión de eventos

| Operación | Resultado HTTP |
|---|---|
| Registro con rol `organizer` solicitado | 201, rol `user` |
| Consulta pública sin sesión, excluyendo borradores y cancelados | 200 |
| Creación de evento sin sesión | 401 |
| Creación de evento con rol `user` | 403 |
| Creación de evento con rol `organizer` o `admin` | 201 |
| Creación con campos protegidos enviados por el cliente | 201, organizador autenticado y reservas en cero |
| Creación con datos inválidos | 400 |
| Actualización sin sesión o con rol `user` | 401 / 403 |
| Actualización de evento propio por organizador | 200 |
| Actualización de evento ajeno por organizador | 403 |
| Actualización de evento ajeno por administrador | 200 |
| Actualización con identificador inválido o datos inválidos | 400 |
| Actualización de evento inexistente | 404 |
| Capacidad inferior a las reservas o borrador con reservas | 409 |
| Publicación de un evento en borrador | 200 |
| Cancelación sin sesión, con rol `user` o de evento ajeno por organizador | 401 / 403 / 403 |
| Cancelación de evento propio por organizador o por administrador | 200 |
| Cancelación con identificador inválido o inexistente | 400 / 404 |
| Repetición de cancelación o modificación de evento cancelado | 409 |
| Reactivación de inscripción en evento cancelado | 409 |
| Listado de usuarios sin sesión | 401 |
| Listado de usuarios con rol `user` u `organizer` | 403 |
| Listado de usuarios con rol `admin` | 200, sin contraseñas |

También se comprobó la cancelación de un evento con entradas reservadas y su inscripción asociada, así como la continuidad del flujo de login, current y logout. Estas verificaciones son manuales; la suite automatizada queda pendiente.

### Pruebas de autorización y gestión de inscripciones

| Operación | Resultado HTTP |
|---|---|
| Acceso a las cuatro rutas de inscripciones sin sesión | 401 |
| Creación de inscripción propia por usuario u organizador, sin enviar `user` | 201 |
| Creación o reactivación a nombre de otro usuario | 403 |
| Listado de inscripciones propias por usuario u organizador | 200 |
| Consulta de inscripción propia por usuario u organizador | 200 |
| Consulta o cancelación de inscripción ajena por usuario u organizador | 403 |
| Cancelación de inscripción propia por usuario u organizador | 200 |
| Listado general de inscripciones por administrador | 200 |
| Consulta y cancelación de inscripción ajena por administrador | 200 |
| Reactivación de inscripción cancelada | 201, mismo identificador |
| Solicitud de cinco entradas | 400 |
| Reactivación sin enviar `quantity` | 201, cantidad predeterminada de 1 |
| Intento de crear una inscripción activa duplicada | 409 |
| Repetición de cancelación de inscripción | 409 |
| Consulta de reservas del evento con una inscripción activa de una entrada | 200, `reservedTickets: 1` |
| Consulta de reservas después de cancelar la inscripción | 200, `reservedTickets: 0` |
| Consulta de reservas después de intentar una doble cancelación | 200, `reservedTickets: 0` |

Las pruebas manuales de esta etapa verificaron la protección de las rutas, los permisos por rol y la continuidad de las reglas de negocio de las inscripciones. Los resultados se comprobaron mediante los códigos HTTP y, en las operaciones correspondientes, los datos devueltos por la API.

### Reproducción del flujo de autenticación

En Postman, registrar un usuario nuevo, iniciar sesión, comprobar la cookie `currentUser` y consultar `/api/sessions/current`. Luego ejecutar `/api/sessions/logout` y volver a consultar `/api/sessions/current`, que debe devolver 401.

## Autor

Proyecto desarrollado por **Julian Jara Aguirre**.