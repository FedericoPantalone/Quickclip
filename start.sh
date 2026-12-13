#!/bin/bash
# QuickClip V26 - Launcher para Linux/macOS

echo ""
echo "╔══════════════════════════════════════════════════════════════╗"
echo "║                     🎬  QuickClip V26                         ║"
echo "║              Editor de Video en el Navegador                  ║"
echo "╚══════════════════════════════════════════════════════════════╝"
echo ""

# Verificar Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js NO está instalado."
    echo "📥 Instálalo con: brew install node  (macOS)"
    echo "                sudo apt install nodejs npm  (Ubuntu/Debian)"
    echo "                https://nodejs.org/  (Linux genérico)"
    exit 1
fi

echo "✅ Node.js: $(node --version)"
echo "✅ npm: $(npm --version)"
echo ""

# Instalar dependencias si no existen
if [ ! -d "node_modules" ]; then
    echo "📦 Primera vez: instalando dependencias..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ Error instalando dependencias"
        exit 1
    fi
    echo "✅ Dependencias instaladas"
    echo ""
else
    echo "✅ Dependencias ya instaladas"
    echo ""
fi

echo "🚀 Iniciando servidor en http://localhost:8080"
echo ""
echo "📝 Para detener: Ctrl+C"
echo ""

# Abrir navegador (Linux/macOS)
if command -v xdg-open &> /dev/null; then
    xdg-open "http://localhost:8080" &
elif command -v open &> /dev/null; then
    open "http://localhost:8080" &
fi

# Iniciar servidor
npm run dev