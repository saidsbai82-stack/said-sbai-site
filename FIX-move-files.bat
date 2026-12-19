@echo off
cd /d "%~dp0"
echo.
echo ===== Nql l-fichiers mn design-system l l-jdr =====
echo.
if not exist "design-system" (
  echo KHATA2: ma l9itch dossier design-system. Hot had l-fichier f l-dossier l-ra2issi dyal l-repo said-sbai-site.
  echo.
  pause
  exit /b 1
)
for %%D in (arabic audio brotes games presentations shared) do (
  if exist "design-system\%%D" (
    echo Kan9el %%D ...
    robocopy "design-system\%%D" "%%D" /E /MOVE /NFL /NDL /NJH /NJS /NP >nul
  )
)
if exist "design-system\index.html" (
  echo Kan9el index.html ...
  move /Y "design-system\index.html" "index.html" >nul
)
echo.
echo SAFI. Daba 7ell GitHub Desktop: Commit to main, w mn b3d Push origin.
echo.
pause
