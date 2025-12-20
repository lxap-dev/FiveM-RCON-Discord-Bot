:: filepath: c:\Users\Synzx\Downloads\rcon bot\fivem-discord-rcon\install.bat
@echo off
chcp 65001 >nul
title FiveM RCON Bot - Installer
color 0A

echo.
echo  ╔═══════════════════════════════════════════════════════════════╗
echo  ║                                                               ║
echo  ║   ███████╗██╗██╗   ██╗███████╗███╗   ███╗                    ║
echo  ║   ██╔════╝██║██║   ██║██╔════╝████╗ ████║                    ║
echo  ║   █████╗  ██║██║   ██║█████╗  ██╔████╔██║                    ║
echo  ║   ██╔══╝  ██║╚██╗ ██╔╝██╔══╝  ██║╚██╔╝██║                    ║
echo  ║   ██║     ██║ ╚████╔╝ ███████╗██║ ╚═╝ ██║                    ║
echo  ║   ╚═╝     ╚═╝  ╚═══╝  ╚══════╝╚═╝     ╚═╝                    ║
echo  ║                                                               ║
echo  ║            RCON Discord Bot - Installer v1.0                  ║
echo  ║                                                               ║
echo  ╚═══════════════════════════════════════════════════════════════╝
echo.
echo.

:: Node.js Check
echo  [1/5] Überprüfe Node.js Installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo.
    echo  ❌ Node.js ist nicht installiert!
    echo.
    echo  Bitte installiere Node.js von: https://nodejs.org/
    echo.
    pause
    exit /b 1
)
for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo  ✅ Node.js gefunden: %NODE_VERSION%
echo.

:: NPM Check
echo  [2/5] Überprüfe npm...
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo  ❌ npm nicht gefunden!
    pause
    exit /b 1
)
for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
echo  ✅ npm gefunden: v%NPM_VERSION%
echo.

:: Dependencies installieren
echo  [3/5] Installiere Abhängigkeiten...
echo.
call npm install
if %errorlevel% neq 0 (
    echo.
    echo  ❌ Fehler beim Installieren der Abhängigkeiten!
    pause
    exit /b 1
)
echo.
echo  ✅ Abhängigkeiten installiert!
echo.

:: .env Datei erstellen
echo  [4/5] Konfiguration erstellen...
echo.

if exist .env (
    echo  ⚠️  .env Datei existiert bereits!
    set /p OVERWRITE="  Überschreiben? (j/n): "
    if /i not "%OVERWRITE%"=="j" goto :skip_env
)

echo.
echo  ┌─────────────────────────────────────────────────────────────┐
echo  │                   DISCORD BOT SETUP                         │
echo  └─────────────────────────────────────────────────────────────┘
echo.
set /p DISCORD_TOKEN="  Discord Bot Token: "
echo.

echo  ┌─────────────────────────────────────────────────────────────┐
echo  │                   TXADMIN SETUP                             │
echo  └─────────────────────────────────────────────────────────────┘
echo.
set /p TXADMIN_HOST="  txAdmin Host [127.0.0.1]: "
if "%TXADMIN_HOST%"=="" set TXADMIN_HOST=127.0.0.1

set /p TXADMIN_PORT="  txAdmin Port [40120]: "
if "%TXADMIN_PORT%"=="" set TXADMIN_PORT=40120

set /p TXADMIN_USER="  txAdmin Benutzername [admin]: "
if "%TXADMIN_USER%"=="" set TXADMIN_USER=admin

set /p TXADMIN_PASS="  txAdmin Passwort: "
echo.

:: .env Datei schreiben
(
echo # ═══════════════════════════════════════════════════════════════
echo # FiveM RCON Discord Bot - Konfiguration
echo # ═══════════════════════════════════════════════════════════════
echo.
echo # Discord Bot Token
echo # Erstelle einen Bot: https://discord.com/developers/applications
echo DISCORD_TOKEN=%DISCORD_TOKEN%
echo.
echo # txAdmin Einstellungen
echo RCON_HOST=%TXADMIN_HOST%
echo TXADMIN_PORT=%TXADMIN_PORT%
echo TXADMIN_USERNAME=%TXADMIN_USER%
echo TXADMIN_PASSWORD=%TXADMIN_PASS%
echo.
echo # Debug Modus (true/false)
echo DEBUG=false
) > .env

echo  ✅ Konfiguration gespeichert!
echo.

:skip_env

:: Slash Commands registrieren
echo  [5/5] Registriere Slash Commands...
echo.
set /p REGISTER_COMMANDS="  Slash Commands jetzt registrieren? (j/n): "
if /i "%REGISTER_COMMANDS%"=="j" (
    call node src/deploy-commands.js 2>nul
    if %errorlevel% equ 0 (
        echo  ✅ Slash Commands registriert!
    ) else (
        echo  ⚠️  Commands konnten nicht registriert werden.
        echo     Starte den Bot einmal, um sie zu registrieren.
    )
)

echo.
echo.
echo  ╔═══════════════════════════════════════════════════════════════╗
echo  ║                                                               ║
echo  ║              ✅ INSTALLATION ABGESCHLOSSEN!                   ║
echo  ║                                                               ║
echo  ╠═══════════════════════════════════════════════════════════════╣
echo  ║                                                               ║
echo  ║   Bot starten:     npm start                                  ║
echo  ║   oder:            node src/bot.js                            ║
echo  ║                                                               ║
echo  ║   Konfiguration:   .env Datei bearbeiten                      ║
echo  ║                                                               ║
echo  ╚═══════════════════════════════════════════════════════════════╝
echo.
echo.
set /p START_NOW="  Bot jetzt starten? (j/n): "
if /i "%START_NOW%"=="j" (
    echo.
    echo  Starte Bot...
    echo.
    call npm start
)

pause