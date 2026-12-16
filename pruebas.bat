@echo off
cd /d "%~dp0"
echo ==========================================
echo   EDUGAME - PRUEBAS Y MEDICIONES
 echo ==========================================

echo [1/2] Ejecutando pruebas automatizadas...
node --test tests/*.test.mjs
if errorlevel 1 (
    echo.
    echo ERROR: Hay pruebas fallidas. Revisa el resultado antes de continuar.
    pause
    exit /b 1
)

echo.
echo [2/2] Generando mediciones experimentales...
node benchmark.mjs
if errorlevel 1 (
    echo.
    echo ERROR: No se pudieron generar las mediciones.
    pause
    exit /b 1
)

echo.
echo Proceso finalizado. Revisa docs\resultados.csv.
pause
