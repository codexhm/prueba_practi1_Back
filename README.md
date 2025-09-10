# PractiCRUD - API REST con NestJS

API REST completa con autenticación JWT y CRUD de usuarios, desarrollada con NestJS, TypeORM y PostgreSQL.

## 🚀 Características

- **Autenticación JWT**: Login y refresh tokens
- **CRUD de Usuarios**: Operaciones completas de usuarios
- **Versionado de API**: Endpoints versionados (`/api/v1/`)
- **Base de Datos**: PostgreSQL con TypeORM
- **Migraciones**: Configuración de migraciones con TypeORM
- **Validaciones**: DTOs con class-validator y class-transformer
- **Documentación**: Swagger/OpenAPI integrado
- **Filtros Globales**: Manejo de errores personalizado
- **Interceptores**: Transformación de respuestas
- **Seguridad**: Hashing de contraseñas con bcrypt

## 📋 Requisitos Previos

- Node.js (versión 18+)
- PostgreSQL (versión 12+)
- npm o yarn

## 🛠️ Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd practicrud
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   
   Crear un archivo `.env` en la raíz del proyecto:
   ```env
   # Database
   DB_HOST=localhost
   DB_PORT=5432
   DB_USERNAME=postgres
   DB_PASSWORD=postgres
   DB_NAME=practicrud

   # JWT
   JWT_SECRET=your-secret-key-here
   JWT_EXPIRES_IN=1h
   JWT_REFRESH_SECRET=your-refresh-secret-key-here
   JWT_REFRESH_EXPIRES_IN=7d

   # App
   PORT=3000
   NODE_ENV=development
   ```

4. **Configurar la base de datos**
   
   Crear la base de datos en PostgreSQL:
   ```sql
   CREATE DATABASE practicrud;
   ```

5. **Ejecutar migraciones**
   ```bash
   npm run migration:run
   ```

## 🚀 Ejecución

### Desarrollo
```bash
npm run start:dev
```

### Producción
```bash
npm run build
npm run start:prod
```

La aplicación estará disponible en:
- API: `http://localhost:3000`
- Documentación Swagger: `http://localhost:3000/api/docs`

## 📚 Endpoints de la API

### Autenticación

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/v1/auth/login` | Iniciar sesión |
| POST | `/api/v1/auth/refresh` | Refrescar token |

### Usuarios

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|---------------|
| GET | `/api/v1/usuarios` | Listar usuarios | ✅ |
| GET | `/api/v1/usuarios/:id` | Obtener usuario | ✅ |
| POST | `/api/v1/usuarios` | Crear usuario | ❌ |
| PATCH | `/api/v1/usuarios/:id` | Actualizar usuario | ✅ |
| DELETE | `/api/v1/usuarios/:id` | Eliminar usuario | ✅ |

### Endpoints de Prueba

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/v1/auth/admin/test` | Prueba módulo auth |
| GET | `/api/v1/usuarios/admin/test` | Prueba módulo usuarios |

## 🔐 Autenticación

La API utiliza JWT (JSON Web Tokens) para la autenticación. 

### Login
```json
POST /api/v1/auth/login
{
  "email": "usuario@example.com",
  "password": "Password123!"
}
```

### Respuesta
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "tokenType": "Bearer",
  "expiresIn": 3600,
  "user": {
    "id": "uuid",
    "nombre": "Juan",
    "apellido": "Pérez",
    "email": "usuario@example.com",
    "isActive": true,
    "createdAt": "2023-01-01T00:00:00.000Z",
    "updatedAt": "2023-01-01T00:00:00.000Z"
  }
}
```

### Uso del Token
Incluir el token en el header Authorization:
```
Authorization: Bearer <access_token>
```

## 👤 Modelo de Usuario

### Crear Usuario
```json
POST /api/v1/usuarios
{
  "nombre": "Juan",
  "apellido": "Pérez",
  "email": "juan.perez@example.com",
  "password": "Password123!"
}
```

### Validaciones
- **Nombre**: 2-100 caracteres, requerido
- **Apellido**: 2-100 caracteres, requerido
- **Email**: Formato válido, único, requerido
- **Password**: Mínimo 8 caracteres, debe contener:
  - Al menos una minúscula
  - Al menos una mayúscula
  - Al menos un número
  - Al menos un carácter especial

## 🗃️ Base de Datos

### Estructura de la tabla `usuarios`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador único (PK) |
| nombre | VARCHAR(100) | Nombre del usuario |
| apellido | VARCHAR(100) | Apellido del usuario |
| email | VARCHAR(255) | Email único del usuario |
| password | VARCHAR(255) | Contraseña hasheada |
| isActive | BOOLEAN | Estado activo del usuario |
| createdAt | TIMESTAMP | Fecha de creación |
| updatedAt | TIMESTAMP | Fecha de última actualización |

### Migraciones

Generar nueva migración:
```bash
npm run migration:generate -- src/database/migrations/MigrationName
```

Ejecutar migraciones:
```bash
npm run migration:run
```

Revertir migración:
```bash
npm run migration:revert
```

## 🧪 Testing

```bash
# Tests unitarios
npm run test

# Tests con cobertura
npm run test:cov

# Tests e2e
npm run test:e2e

# Tests en modo watch
npm run test:watch
```

## 📖 Documentación

La documentación completa de la API está disponible a través de Swagger UI en:
`http://localhost:3000/api/docs`

## 🏗️ Estructura del Proyecto

```
src/
├── core/                     # Funcionalidades core
│   ├── filters/             # Filtros globales
│   └── interceptors/        # Interceptores globales
├── database/                # Configuración de base de datos
│   ├── migrations/          # Migraciones
│   └── database.config.ts   # Configuración TypeORM
├── modules/                 # Módulos de la aplicación
│   ├── auth/               # Módulo de autenticación
│   │   ├── guards/         # Guards JWT
│   │   ├── models/         # DTOs de auth
│   │   ├── strategies/     # Estrategias Passport
│   │   ├── auth.controller.ts
│   │   ├── auth.module.ts
│   │   └── auth.service.ts
│   └── usuarios/           # Módulo de usuarios
│       ├── models/         # DTOs y entidades
│       ├── usuarios.controller.ts
│       ├── usuarios.module.ts
│       └── usuarios.service.ts
├── shared/                 # Utilidades compartidas
├── app.module.ts          # Módulo raíz
└── main.ts               # Punto de entrada
```

## 🛡️ Seguridad

- **Hashing de contraseñas**: bcrypt con salt rounds 12
- **JWT**: Tokens firmados con secretos seguros
- **Validación**: Validación estricta de entrada
- **CORS**: Configurado para desarrollo
- **Rate Limiting**: Recomendado para producción

## 📝 Buenas Prácticas Implementadas

- **Principios SOLID**: Arquitectura modular y desacoplada
- **Clean Code**: Código limpio y bien documentado
- **TypeScript**: Tipado fuerte en toda la aplicación
- **DTOs**: Validación y transformación de datos
- **Error Handling**: Manejo global de errores
- **Logging**: Sistema de logs estructurado
- **Documentación**: JSDoc y Swagger

## 🚀 Despliegue

### Variables de Entorno para Producción
```env
NODE_ENV=production
PORT=3000
DB_HOST=your-production-db-host
DB_PORT=5432
DB_USERNAME=your-db-username
DB_PASSWORD=your-secure-password
DB_NAME=practicrud
JWT_SECRET=your-very-secure-jwt-secret
JWT_REFRESH_SECRET=your-very-secure-refresh-secret
```

### Docker (Opcional)
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "start:prod"]
```

## 🤝 Contribución

1. Fork el proyecto
2. Crear una rama para la feature (`git checkout -b feature/AmazingFeature`)
3. Commit los cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia ISC.
