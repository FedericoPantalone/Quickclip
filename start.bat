@echo off
chcp 65001 >nul
title QuickClip V26 - Editor de Video
color 0A

echo.
echo  ╔══════════════════════════════════════════════════════════════╗
echo  ║                     🎬  QuickClip V26                         ║
echo  ║              Editor de Video en el Navegador                  ║
echo  ╚══════════════════════════════════════════════════════════════╝
echo.

REM Verificar si Node.js está instalado
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Node.js NO está instalado.
    echo.
    echo 📥 Descárgalo de: https://nodejs.org/
    echo    (Versión LTS recomendada)
    echo.
    pause
    exit /b 1
)

echo ✅ Node.js detectado: %node%
echo.

REM Verificar si npm está instalado
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ npm no encontrado (viene con Node.js)
    pause
    exit /b 1
)

echo ✅ npm detectado: %npm%
echo.

REM Verificar si node_modules existe
if not exist "node_modules" (
    echo 📦 Primera vez: instalando dependencias...
    echo.
    npm install
    if %errorlevel% neq 0 (
        echo ❌ Error instalando dependencias
        pause
        exit /b 1
    )
    echo.
    echo ✅ Dependencias instaladas
    echo.
) else (
    echo ✅ Dependencias ya instaladas
    echo.
)

echo 🚀 Iniciando servidor en http://localhost:8080
echo.
echo 📝 Para detener: Ctrl+C
echo.

REM Abrir navegador automáticamente (Windows)
start "" "http://localhost:8080"

REM Iniciar servidor
npm run dev

pause