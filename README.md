# Task API - Gestión de Tareas Profesional

Esta es una API RESTful construida con **Node.js**, **Express** y **TypeScript**, utilizando **TypeORM** para la persistencia de datos en **PostgreSQL** y **Docker** para la infraestructura.

## 🚀 Requisitos Previos

Asegúrate de tener instalado lo siguiente:
- [Node.js](https://nodejs.org/) (v18 o superior)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Git](https://git-scm.com/)

---

## 🛠️ Instalación y Configuración

### 1. Clonar el proyecto e instalar dependencias
```bash
npm install
```

### 2. Configuración de Variables de Entorno
Crea un archivo llamado `.env` en la raíz del proyecto (puedes copiar el contenido de `.env.template` si existe) y configura las siguientes variables:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=task_db
PORT=3000
JWT_SECRET=tu_clave_secreta_aqui
```

### 3. Levantar la Base de Datos con Docker
Utilizamos Docker para ejecutar PostgreSQL de forma aislada:
```bash
docker-compose up -d
```

### 4. Ejecutar en modo desarrollo
Para iniciar la API con recarga automática al detectar cambios:
```bash
npm run dev:watch
```

La API estará disponible en: `http://localhost:3000`

---

## 🧱 Arquitectura del Proyecto

El proyecto sigue una arquitectura de 3 capas para facilitar el mantenimiento:
- **Routes**: Definición de endpoints (`/src/routes`).
- **Controllers**: Manejo de peticiones HTTP (`/src/controllers`).
- **Services**: Lógica de negocio y acceso a datos (`/src/services`).
- **Entities**: Modelos de base de datos de TypeORM (`/src/entities`).
- **Middlewares**: Funciones de seguridad y validación (`/src/middlewares`).

---

## 🔐 Autenticación y Seguridad

- **Bcrypt**: Las contraseñas se cifran antes de guardarse en la base de datos.
- **JWT (JSON Web Token)**: Las rutas de tareas están protegidas. Debes iniciar sesión para obtener un token y enviarlo en la cabecera:
  `Authorization: Bearer <TU_TOKEN>`

---

## 📡 Endpoints Principales

### Usuarios
- `POST /api/users/register`: Registro de nuevos usuarios.
- `POST /api/users/login`: Login para obtener el token JWT.

### Tareas (Requieren Autenticación)
- `GET /api/tasks`: Listar todas las tareas.
- `POST /api/tasks`: Crear una nueva tarea.
- `PUT /api/tasks/:id`: Actualizar una tarea existente.
- `DELETE /api/tasks/:id`: Eliminar una tarea.

---

## 🐳 Comandos de Docker Útiles
- **Levantar todo**: `docker-compose up -d`
- **Detener servicios**: `docker-compose stop`
- **Borrar contenedores y datos**: `docker-compose down -v`
