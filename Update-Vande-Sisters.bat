@echo off
setlocal

set "REPO_RAW=https://raw.githubusercontent.com/nirmitbansal/Vande-Sisters-Extension/main"
set "TARGET_DIR=%USERPROFILE%\Documents\Vande-Sisters"
set "TEMP_DIR=%TARGET_DIR%\.update_tmp"

echo ==================================================
echo         Vande Sisters - 1-Click Updater
echo ==================================================
echo.

if not exist "%TARGET_DIR%" mkdir "%TARGET_DIR%"
if exist "%TEMP_DIR%" rmdir /s /q "%TEMP_DIR%"
mkdir "%TEMP_DIR%"

for %%F in (manifest.json background.js popup.html popup.js content.js icon.png) do (
    echo Downloading %%F...
    curl.exe -fsSL -H "Cache-Control: no-cache" "%REPO_RAW%/%%F?t=%RANDOM%" -o "%TEMP_DIR%\%%F"
    if errorlevel 1 (
        echo.
        echo [ERROR] Could not download %%F.
        echo Your existing Vande Sisters files were NOT changed.
        echo Check your internet connection and try again.
        rmdir /s /q "%TEMP_DIR%"
        pause
        exit /b 1
    )
)

for %%F in (manifest.json background.js popup.html popup.js content.js icon.png) do (
    move /y "%TEMP_DIR%\%%F" "%TARGET_DIR%\%%F" >nul
)
rmdir /s /q "%TEMP_DIR%"

echo.
echo [SUCCESS] Vande Sisters is installed and up to date!
echo Folder location: %TARGET_DIR%
echo.
echo Next step: Close and reopen Google Chrome.
echo.
pause