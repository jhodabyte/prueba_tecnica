# Frontend - Angular

## Descripción

Frontend desarrollado con Angular que incluye formularios de login/registro y CRUD de productos con autenticación JWT.

## Requisitos Previos

- Node.js (v18 o superior)
- npm o yarn
- Angular CLI (se instala automáticamente con npm install)

## Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Configurar la URL del backend:
Edita `src/environments/environment.ts` si necesitas cambiar la URL del API:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000'
};
```

## Ejecución

### Modo desarrollo:
```bash
npm start
```

O usando Angular CLI:
```bash
ng serve
```

La aplicación estará disponible en `http://localhost:4200`

### Compilar para producción:
```bash
npm run build
```

## Funcionalidades

### Autenticación
- **Login**: Formulario de inicio de sesión con validación
- **Registro**: Formulario de registro de nuevos usuarios
- El token JWT se guarda automáticamente en localStorage
- El interceptor HTTP agrega el token a todas las peticiones

### Productos
- **Lista de productos**: Muestra todos los productos del usuario autenticado
- **Crear producto**: Formulario modal para crear nuevos productos
- **Editar producto**: Formulario modal para editar productos existentes
- **Eliminar producto**: Confirmación antes de eliminar
- **Protección de rutas**: Las rutas de productos requieren autenticación

## Estructura del Proyecto

```
frontend/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── login/          # Componente de login
│   │   │   ├── register/       # Componente de registro
│   │   │   └── products/       # Componentes de productos
│   │   ├── services/           # Servicios (auth, product, interceptor)
│   │   ├── guards/             # Guards de autenticación
│   │   ├── models/             # Interfaces/Modelos
│   │   ├── app.module.ts       # Módulo principal
│   │   └── app-routing.module.ts
│   ├── environments/           # Configuración de entornos
│   └── styles.css              # Estilos globales
└── package.json
```

## Servicios

- **AuthService**: Maneja registro, login, logout y verificación de autenticación
- **ProductService**: Maneja todas las operaciones CRUD de productos
- **HttpInterceptorService**: Agrega automáticamente el token JWT a las peticiones HTTP

