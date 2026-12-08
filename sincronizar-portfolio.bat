@echo off
cd /d "%~dp0"
echo [1/3] Actualizando inventario automatico de imagenes y videos...
powershell -ExecutionPolicy Bypass -File "%~dp0scripts\update-media.ps1"
if errorlevel 1 (
  echo Error al generar el manifiesto.
  pause
  exit /b 1
)
echo [2/3] Preparando cambios para GitHub...
git add -A
git diff --staged --quiet
if errorlevel 1 (
  git commit -m "Actualizar piezas graficas del portfolio"
  echo [3/3] Subiendo a GitHub para actualizar Vercel...
  git push origin main
  echo Listo! Vercel actualizara tu portfolio en unos segundos.
) else (
  echo No hay cambios nuevos para subir.
)
pause
