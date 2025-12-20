@echo off
chcp 65001 >nul
title FiveM RCON Bot - Discord Controller
mode con: cols=75 lines=45
color 0B

:start
cls
echo.
echo  ╔═══════════════════════════════════════════════════════════════════════╗
echo  ║                                                                       ║
echo  ║   ██████╗  ██████╗ ██████╗ ███╗   ██╗    ██████╗  ██████╗ ████████╗   ║
echo  ║   ██╔══██╗██╔════╝██╔═══██╗████╗  ██║    ██╔══██╗██╔═══██╗╚══██╔══╝   ║
echo  ║   ██████╔╝██║     ██║   ██║██╔██╗ ██║    ██████╔╝██║   ██║   ██║      ║
echo  ║   ██╔══██╗██║     ██║   ██║██║╚██╗██║    ██╔══██╗██║   ██║   ██║      ║
echo  ║   ██║  ██║╚██████╗╚██████╔╝██║ ╚████║    ██████╔╝╚██████╔╝   ██║      ║
echo  ║   ╚═╝  ╚═╝ ╚═════╝ ╚═════╝ ╚═╝  ╚═══╝    ╚═════╝  ╚═════╝    ╚═╝      ║
echo  ║                                                                       ║
echo  ║              » FIVEM DISCORD RCON CONTROLLER v1.0 «                   ║
echo  ║                                                                       ║
echo  ╚═══════════════════════════════════════════════════════════════════════╝
echo.

cd /d "%~dp0"

:: Prüfe Node.js Installation
echo  ┌───────────────────────────────────────────────────────────────────────┐
echo  │  [~] Systemprüfung läuft...                                           │
echo  └───────────────────────────────────────────────────────────────────────┘
echo.
timeout /t 1 >nul

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo  ┌───────────────────────────────────────────────────────────────────────┐
    echo  │  [X] FEHLER: Node.js wurde nicht gefunden!                            │
    echo  │                                                                       │
    echo  │      Bitte installiere Node.js von:                                   │
    echo  │      https://nodejs.org                                               │
    echo  └───────────────────────────────────────────────────────────────────────┘
    echo.
    pause
    exit
)

echo  ┌───────────────────────────────────────────────────────────────────────┐
echo  │  [OK] Node.js gefunden                                                │
echo  └───────────────────────────────────────────────────────────────────────┘
echo.

:: Prüfe ob node_modules existiert
if not exist "node_modules" (
    echo  ┌───────────────────────────────────────────────────────────────────────┐
    echo  │  [~] Erstinstallation erkannt                                         │
    echo  │                                                                       │
    echo  │      Lade erforderliche Pakete herunter...                            │
    echo  │      Dies kann einen Moment dauern.                                   │
    echo  └───────────────────────────────────────────────────────────────────────┘
    echo.
    echo  ═══════════════════════════════════════════════════════════════════════════
    npm install
    echo  ═══════════════════════════════════════════════════════════════════════════
    echo.
    echo  ┌───────────────────────────────────────────────────────────────────────┐
    echo  │  [OK] Pakete erfolgreich installiert                                  │
    echo  └───────────────────────────────────────────────────────────────────────┘
    echo.
)

:: Prüfe ob .env existiert
if not exist ".env" (
    echo  ┌───────────────────────────────────────────────────────────────────────┐
    echo  │  [X] FEHLER: .env Datei nicht gefunden!                               │
    echo  │                                                                       │
    echo  │      Erstelle eine .env Datei mit folgendem Inhalt:                   │
    echo  │                                                                       │
    echo  │      ┌─────────────────────────────────────────────────────────────┐  │
    echo  │      │ BOT_TOKEN=dein_discord_bot_token                            │  │
    echo  │      │ RCON_HOST=127.0.0.1                                         │  │
    echo  │      │ RCON_PORT=30120                                             │  │
    echo  │      │ RCON_PASSWORD=dein_rcon_passwort                            │  │
    echo  │      └─────────────────────────────────────────────────────────────┘  │
    echo  │                                                                       │
    echo  │      Siehe .env.example für eine Vorlage.                             │
    echo  └───────────────────────────────────────────────────────────────────────┘
    echo.
    pause
    exit
)

echo  ┌───────────────────────────────────────────────────────────────────────┐
echo  │  [OK] Konfiguration gefunden                                          │
echo  └───────────────────────────────────────────────────────────────────────┘
echo.

:: Prüfe ob config.json existiert
if not exist "config.json" (
    echo  ┌───────────────────────────────────────────────────────────────────────┐
    echo  │  [X] FEHLER: config.json nicht gefunden!                              │
    echo  │                                                                       │
    echo  │      Bitte stelle sicher, dass die config.json vorhanden ist.         │
    echo  └───────────────────────────────────────────────────────────────────────┘
    echo.
    pause
    exit
)

echo  ┌───────────────────────────────────────────────────────────────────────┐
echo  │  [~] Verbindung wird hergestellt...                                   │
echo  └───────────────────────────────────────────────────────────────────────┘
echo.
timeout /t 2 >nul

cls
echo.
echo  ╔═══════════════════════════════════════════════════════════════════════╗
echo  ║                                                                       ║
echo  ║   ██████╗  ██████╗ ██████╗ ███╗   ██╗    ██████╗  ██████╗ ████████╗   ║
echo  ║   ██╔══██╗██╔════╝██╔═══██╗████╗  ██║    ██╔══██╗██╔═══██╗╚══██╔══╝   ║
echo  ║   ██████╔╝██║     ██║   ██║██╔██╗ ██║    ██████╔╝██║   ██║   ██║      ║
echo  ║   ██╔══██╗██║     ██║   ██║██║╚██╗██║    ██╔══██╗██║   ██║   ██║      ║
echo  ║   ██║  ██║╚██████╗╚██████╔╝██║ ╚████║    ██████╔╝╚██████╔╝   ██║      ║
echo  ║   ╚═╝  ╚═╝ ╚═════╝ ╚═════╝ ╚═╝  ╚═══╝    ╚═════╝  ╚═════╝    ╚═╝      ║
echo  ║                                                                       ║
echo  ║              » FIVEM DISCORD RCON CONTROLLER v1.0 «                   ║
echo  ║                                                                       ║
echo  ╚═══════════════════════════════════════════════════════════════════════╝
echo.
echo  ╔═══════════════════════════════════════════════════════════════════════╗
echo  ║                                                                       ║
echo  ║  [OK] Status: ONLINE                                                  ║
echo  ║                                                                       ║
echo  ║       » Befehl:     /rcon [command]                                   ║
echo  ║       » Version:    1.0.0                                             ║
echo  ║       » Protokoll:  RCON                                              ║
echo  ║                                                                       ║
echo  ║  ┌─────────────────────────────────────────────────────────────────┐  ║
echo  ║  │  Drücke STRG+C um den Bot zu beenden.                           │  ║
echo  ║  └─────────────────────────────────────────────────────────────────┘  ║
echo  ║                                                                       ║
echo  ╚═══════════════════════════════════════════════════════════════════════╝
echo.
echo  ═══════════════════════════════════════════════════════════════════════════
echo   » Bot-Konsole:
echo  ═══════════════════════════════════════════════════════════════════════════
echo.

node src/bot.js

echo.
echo  ═══════════════════════════════════════════════════════════════════════════
echo.
echo  ╔═══════════════════════════════════════════════════════════════════════╗
echo  ║                                                                       ║
echo  ║  [X] BOT GESTOPPT                                                     ║
echo  ║                                                                       ║
echo  ║      Der Bot wurde beendet oder die Verbindung ging verloren.         ║
echo  ║                                                                       ║
echo  ║  ┌─────────────────────────────────────────────────────────────────┐  ║
echo  ║  │  [R] Neustart    [Q] Beenden                                    │  ║
echo  ║  └─────────────────────────────────────────────────────────────────┘  ║
echo  ║                                                                       ║
echo  ╚═══════════════════════════════════════════════════════════════════════╝
echo.

choice /c RQ /n /m "  Auswahl: "
if %errorlevel%==1 goto start
if %errorlevel%==2 exit