#!/bin/bash
# Script para verificar que todo está instalado correctamente

echo "🔍 Verificando requisitos..."
echo ""

# Verificar Node.js
if command -v node &> /dev/null; then
    echo "✅ Node.js: $(node --version)"
else
    echo "❌ Node.js no está instalado"
    exit 1
fi

# Verificar npm
if command -v npm &> /dev/null; then
    echo "✅ npm: $(npm --version)"
else
    echo "❌ npm no está instalado"
    exit 1
fi

# Verificar Java
if command -v java &> /dev/null; then
    echo "✅ Java: $(java -version 2>&1 | grep version | awk '{print $3}' | tr -d '"')"
else
    echo "❌ Java no está instalado"
    exit 1
fi

# Verificar Android Studio/SDK
if [ -z "$ANDROID_HOME" ]; then
    echo "⚠️  ANDROID_HOME no configurado (necesario para compilar Android)"
else
    echo "✅ ANDROID_HOME: $ANDROID_HOME"
fi

echo ""
echo "🎉 Todos los requisitos están instalados!"
echo ""
echo "Próximo paso: npm install"
