/**
 * Script de diagnóstico JWT para PractiCRUD
 */

const jwt = require('jsonwebtoken');
require('dotenv').config();

console.log('🔍 Diagnóstico JWT - PractiCRUD');
console.log('================================');

// 1. Verificar variables de entorno
console.log('\n📋 Variables de Entorno:');
console.log('JWT_SECRET:', process.env.JWT_SECRET ? '✅ Configurado' : '❌ No configurado');
console.log('JWT_EXPIRES_IN:', process.env.JWT_EXPIRES_IN || 'No configurado');
console.log('JWT_REFRESH_SECRET:', process.env.JWT_REFRESH_SECRET ? '✅ Configurado' : '❌ No configurado');
console.log('JWT_REFRESH_EXPIRES_IN:', process.env.JWT_REFRESH_EXPIRES_IN || 'No configurado');

// 2. Generar token de prueba
console.log('\n🔑 Generación de Token de Prueba:');
try {
  const testPayload = {
    sub: 'test-user-id',
    email: 'test@example.com',
    rolUser: 'admin'
  };
  
  const secret = process.env.JWT_SECRET || 'fallback-secret';
  const expiresIn = process.env.JWT_EXPIRES_IN || '1h';
  
  const testToken = jwt.sign(testPayload, secret, { expiresIn });
  console.log('✅ Token generado exitosamente');
  console.log('Token:', testToken.substring(0, 50) + '...');
  
  // 3. Verificar token
  console.log('\n🔓 Verificación de Token:');
  const decoded = jwt.verify(testToken, secret);
  console.log('✅ Token verificado exitosamente');
  console.log('Payload decodificado:', JSON.stringify(decoded, null, 2));
  
} catch (error) {
  console.log('❌ Error al generar/verificar token:', error.message);
}

// 4. Verificar conexión a base de datos
console.log('\n🗄️ Variables de Base de Datos:');
console.log('DB_HOST:', process.env.DB_HOST || 'No configurado');
console.log('DB_PORT:', process.env.DB_PORT || 'No configurado');
console.log('DB_USERNAME:', process.env.DB_USERNAME || 'No configurado');
console.log('DB_PASSWORD:', process.env.DB_PASSWORD ? '✅ Configurado' : '❌ No configurado');
console.log('DB_NAME:', process.env.DB_NAME || 'No configurado');

console.log('\n🎯 Recomendaciones:');
console.log('1. Verificar que el archivo .env existe y tiene las variables JWT');
console.log('2. Asegurar que el frontend envía el token en el header Authorization');
console.log('3. Verificar que el usuario existe en la base de datos');
console.log('4. Comprobar que el token no ha expirado');

console.log('\n📝 Para probar manualmente:');
console.log('curl -H "Authorization: Bearer TOKEN_AQUI" http://localhost:3000/api/v1/usuarios/admin/test');
