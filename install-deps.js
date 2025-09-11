#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');

console.log('🔧 Resolviendo conflictos de dependencias...\n');

try {
  // Limpiar node_modules y package-lock.json si existen
  console.log('🧹 Limpiando instalaciones anteriores...');
  if (fs.existsSync('node_modules')) {
    execSync('rmdir /s /q node_modules', { stdio: 'inherit', shell: true });
  }
  if (fs.existsSync('package-lock.json')) {
    execSync('del package-lock.json', { stdio: 'inherit', shell: true });
  }

  // Instalar con legacy-peer-deps
  console.log('📦 Instalando dependencias con legacy-peer-deps...');
  execSync('npm install --legacy-peer-deps', { stdio: 'inherit' });

  console.log('✅ Dependencias instaladas correctamente!');
  console.log('\n🚀 Ahora puedes ejecutar:');
  console.log('  npm run dev     # Para desarrollo');
  console.log('  npm run build   # Para producción');

} catch (error) {
  console.error('❌ Error durante la instalación:', error.message);
  console.log('\n🔄 Intentando con --force...');
  
  try {
    execSync('npm install --force', { stdio: 'inherit' });
    console.log('✅ Instalación con --force exitosa!');
  } catch (forceError) {
    console.error('❌ Error con --force:', forceError.message);
    console.log('\n📋 Soluciones alternativas:');
    console.log('1. Usar yarn en lugar de npm');
    console.log('2. Verificar que Node.js esté actualizado');
    console.log('3. Revisar la configuración de red/proxy');
  }
}
