@echo off
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
    echo Node.js no encontrado. Instala Node.js 18 o superior.
    pause
    exit /b 1
)

start "EduGame - navegador" cmd /c "timeout /t 2 /nobreak >nul & start http://localhost:3000"
node server.mjs
if errorlevel 1 (
    echo No se pudo iniciar EduGame. Comprueba si el puerto 3000 esta ocupado.
    pause
)
