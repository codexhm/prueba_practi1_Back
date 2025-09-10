# Guía de Configuración Rápida - PractiCRUD

## ⚡ Configuración Rápida

### 1. Instalar dependencias
```bash
npm install
```

### 2. Configurar PostgreSQL

#### Opción A: PostgreSQL Local
1. Instalar PostgreSQL en tu sistema
2. Crear la base de datos:
```sql
CREATE DATABASE practicrud;
```

#### Opción B: Docker PostgreSQL
```bash
docker run --name postgres-practicrud \
  -e POSTGRES_DB=practicrud \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -p 5432:5432 \
  -d postgres:13
```

### 3. Configurar variables de entorno

Crear archivo `.env` (copiar de `env.example`):
```bash
cp env.example .env
```

Editar `.env` con tus configuraciones:
```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_NAME=practicrud

# JWT - CAMBIAR EN PRODUCCIÓN
JWT_SECRET=mi-clave-secreta-super-segura-2023
JWT_EXPIRES_IN=1h
JWT_REFRESH_SECRET=mi-clave-refresh-super-segura-2023
JWT_REFRESH_EXPIRES_IN=7d

# App
PORT=3000
NODE_ENV=development
```

### 4. Ejecutar migraciones
```bash
npm run migration:run
```

### 5. Iniciar la aplicación
```bash
npm run start:dev
```

### 6. Verificar instalación

Abrir en el navegador:
- API: http://localhost:3000
- Swagger: http://localhost:3000/api/docs

## 🧪 Probar la API

### 1. Crear un usuario
```bash
curl -X POST http://localhost:3000/api/v1/usuarios \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Juan",
    "apellido": "Pérez",
    "email": "juan.perez@example.com",
    "password": "Password123!"
  }'
```

### 2. Hacer login
```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "juan.perez@example.com",
    "password": "Password123!"
  }'
```

### 3. Usar el token para obtener usuarios
```bash
curl -X GET http://localhost:3000/api/v1/usuarios \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN_HERE"
```

## 🔧 Comandos Útiles

```bash
# Desarrollo
npm run start:dev          # Iniciar en modo desarrollo
npm run build             # Compilar proyecto
npm run start:prod        # Iniciar en producción

# Base de datos
npm run migration:generate -- src/database/migrations/MigrationName
npm run migration:run     # Ejecutar migraciones
npm run migration:revert  # Revertir migración

# Testing
npm run test              # Tests unitarios
npm run test:e2e         # Tests end-to-end
npm run test:cov         # Tests con cobertura

# Linting
npm run lint             # Ejecutar ESLint
npm run format           # Formatear código con Prettier
```

## ❗ Solución de Problemas

### Error de conexión a base de datos
1. Verificar que PostgreSQL esté corriendo
2. Verificar credenciales en `.env`
3. Verificar que la base de datos `practicrud` existe

### Error de compilación
```bash
npm run build
```

### Error de dependencias
```bash
npm install --legacy-peer-deps
```

### Puerto ocupado
Cambiar `PORT=3001` en `.env`

## 📚 Recursos Adicionales

- [Documentación NestJS](https://docs.nestjs.com/)
- [TypeORM Documentation](https://typeorm.io/)
- [Swagger UI](http://localhost:3000/api/docs) (después de iniciar la app)
