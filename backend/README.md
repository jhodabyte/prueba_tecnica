# Backend - NestJS con MySQL y JWT

## Descripción

Backend desarrollado con NestJS que incluye autenticación JWT y CRUD de productos protegido.

## Requisitos Previos

- Node.js (v18 o superior)
- MySQL (v8 o superior)
- npm o yarn

## Instalación

1. Instalar dependencias:

```bash
npm install
```

2. Configurar variables de entorno:
   Crea un archivo `.env` en la raíz del backend con las siguientes variables:

```
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=tu_contraseña
DB_DATABASE=fletx_db
JWT_SECRET=tu-secret-key-segura
JWT_EXPIRES_IN=24h
PORT=3000
```

3. Crear la base de datos en MySQL:

```sql
CREATE DATABASE fletx_db;
```

## Ejecución

### Modo desarrollo:

```bash
npm run start:dev
```

### Modo producción:

```bash
npm run build
npm run start:prod
```

El servidor estará disponible en `http://localhost:3000`

## Endpoints

### Autenticación

- `POST /auth/register` - Registro de usuario
  - Body: `{ "email": "user@example.com", "password": "password123" }`

- `POST /auth/login` - Inicio de sesión
  - Body: `{ "email": "user@example.com", "password": "password123" }`
  - Response: `{ "access_token": "jwt_token" }`

### Productos (Protegidos - Requieren JWT)

- `GET /products` - Obtener todos los productos del usuario
- `GET /products/:id` - Obtener un producto por ID
- `POST /products` - Crear un nuevo producto
  - Body: `{ "nombre": "Producto", "descripcion": "Descripción", "precio": 100.00 }`
- `PATCH /products/:id` - Actualizar un producto
- `DELETE /products/:id` - Eliminar un producto

Todas las rutas de productos requieren el header:

```
Authorization: Bearer <token>
```

## Estructura del Proyecto

```
backend/
├── src/
│   ├── auth/           # Módulo de autenticación
│   ├── users/          # Módulo de usuarios
│   ├── products/       # Módulo de productos
│   ├── app.module.ts   # Módulo principal
│   └── main.ts         # Punto de entrada
├── .env                # Variables de entorno
└── package.json
```
