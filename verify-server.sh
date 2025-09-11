#!/bin/bash

echo "🔍 Verificación completa del servidor PractiCRUD"
echo "=============================================="

# Verificar que la aplicación esté corriendo
echo -e "\n📡 Estado de la aplicación:"
if curl -s http://localhost:3000/api/v1/usuarios/admin/test > /dev/null; then
    echo "✅ Aplicación responde (sin autenticación)"
else
    echo "❌ Aplicación no responde"
fi

# Verificar variables de entorno
echo -e "\n📋 Variables de entorno críticas:"
if [ -f .env ]; then
    echo "✅ Archivo .env existe"
    if grep -q "JWT_SECRET" .env; then
        echo "✅ JWT_SECRET configurado"
    else
        echo "❌ JWT_SECRET no encontrado en .env"
    fi
    if grep -q "DB_" .env; then
        echo "✅ Variables de DB configuradas"
    else
        echo "❌ Variables de DB no encontradas"
    fi
else
    echo "❌ Archivo .env no existe"
fi

# Verificar base de datos
echo -e "\n🗄️ Conexión a base de datos:"
if command -v psql > /dev/null; then
    if psql -U practicrud_user -d practicrud -c "SELECT 1;" > /dev/null 2>&1; then
        echo "✅ Conexión a PostgreSQL exitosa"
        
        # Verificar tablas
        TABLES=$(psql -U practicrud_user -d practicrud -t -c "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = 'public';")
        if [ "$TABLES" -gt 0 ]; then
            echo "✅ Tablas existen ($TABLES tablas encontradas)"
        else
            echo "❌ No se encontraron tablas - ejecutar migraciones"
        fi
        
        # Verificar usuarios
        USERS=$(psql -U practicrud_user -d practicrud -t -c "SELECT COUNT(*) FROM usuarios;" 2>/dev/null || echo "0")
        echo "📊 Usuarios en base de datos: $USERS"
        
    else
        echo "❌ No se puede conectar a PostgreSQL"
    fi
else
    echo "⚠️ psql no está instalado"
fi

# Verificar procesos
echo -e "\n🔄 Procesos de la aplicación:"
if pgrep -f "node.*dist/main" > /dev/null; then
    echo "✅ Proceso Node.js corriendo"
    echo "PID: $(pgrep -f 'node.*dist/main')"
else
    echo "❌ Proceso Node.js no encontrado"
fi

# Verificar puertos
echo -e "\n🌐 Puertos en uso:"
if netstat -tlnp 2>/dev/null | grep :3000 > /dev/null; then
    echo "✅ Puerto 3000 en uso"
else
    echo "❌ Puerto 3000 no está siendo usado"
fi

echo -e "\n🎯 Comandos de solución rápida:"
echo "1. Reiniciar app: pm2 restart all"
echo "2. Ver logs: pm2 logs"
echo "3. Ejecutar migraciones: npm run migration:run"
echo "4. Verificar .env: cat .env"
echo "5. Probar endpoint: curl http://localhost:3000/api/v1/usuarios/admin/test"
