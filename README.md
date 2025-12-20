<div align="center">

# 🎮 FiveM RCON Discord Bot

Ein Discord Bot zur Steuerung deines FiveM Servers über txAdmin. Sende RCON-Befehle direkt über Discord mit schönen Embeds und interaktiven Buttons.

![Version](https://img.shields.io/badge/Version-1.0.0-purple)
![Discord.js](https://img.shields.io/badge/Discord.js-v14-blue)
![Node.js](https://img.shields.io/badge/Node.js-v18+-green)
![txAdmin](https://img.shields.io/badge/txAdmin-v8+-orange)
![Made by](https://img.shields.io/badge/Made%20by-Synzx-ff69b4)

---

</div>

## 👨‍💻 Entwickler

**Made with 💜 by Synzx**

- Discord: `zollfahndungsdienst`
- GitHub: [dpx-synzx](https://github.com/dpx-synzx)

---

## 📋 Inhaltsverzeichnis

- [Entwickler](#-entwickler)
- [Features](#-features)
- [Voraussetzungen](#-voraussetzungen)
- [Installation](#-installation)
- [Konfiguration](#-konfiguration)
- [Verwendung](#-verwendung)
- [Befehle](#-befehle)
- [Ordnerstruktur](#-ordnerstruktur)
- [FAQ](#-faq)

---

## ✨ Features

### RCON Steuerung
- **Slash Commands** - Moderne Discord Slash Commands mit Autocomplete
- **Echtzeit-Ausgabe** - Server-Antworten direkt im Discord
- **Alle RCON Befehle** - Unterstützt alle FiveM/txAdmin Befehle

### Schönes Design
- **Farbcodierte Embeds** - Grün für Erfolg, Rot für Fehler
- **Terminal-Style** - Befehle werden im Terminal-Look angezeigt
- **Status-Informationen** - Ausführungszeit, Zeichenzahl, Timestamps

### Interaktive Buttons
- **Wiederholen** - Befehl erneut ausführen
- **Refresh** - Resources aktualisieren
- **Resources** - Resource-Liste anzeigen
- **Players** - Spielerliste anzeigen

### Sicherheit
- **txAdmin v8 Support** - Volle Unterstützung mit Socket.IO
- **Keine offenen Ports** - Kommunikation über txAdmin Web-Interface
- **Login-System** - Sichere Authentifizierung

---

## 📦 Voraussetzungen

- [Node.js](https://nodejs.org/) v18 oder höher
- [Discord Bot Token](https://discord.com/developers/applications)
- FiveM Server mit txAdmin v8+
- txAdmin Account mit Console-Berechtigung

---

## 🚀 Installation

### Automatische Installation (Empfohlen)

**Windows:**
```batch
install.bat
```

Das Script führt dich durch alle Schritte!

### Manuelle Installation

#### Schritt 1: Repository herunterladen

```bash
git clone https://github.com/dxe-synzx/fivem-rcon-discord-bot.git
cd fivem-rcon-discord-bot
```

Oder als ZIP herunterladen und entpacken.

#### Schritt 2: Abhängigkeiten installieren

```bash
npm install
```

#### Schritt 3: Discord Bot erstellen

1. Gehe zu [Discord Developer Portal](https://discord.com/developers/applications)
2. Klicke auf **"New Application"**
3. Gib einen Namen ein (z.B. "FiveM RCON")
4. Gehe zu **"Bot"** → **"Add Bot"**
5. Kopiere den **Token** (wird später benötigt)
6. Aktiviere unter **"Privileged Gateway Intents"**:
   - ✅ Message Content Intent
   - ✅ Server Members Intent

#### Schritt 4: Bot einladen

1. Gehe zu **"OAuth2"** → **"URL Generator"**
2. Wähle bei **Scopes**: `bot`, `applications.commands`
3. Wähle bei **Bot Permissions**:
   - Send Messages
   - Embed Links
   - Use Slash Commands
   - Read Message History
4. Kopiere die generierte URL und öffne sie im Browser
5. Wähle deinen Server aus und bestätige

---

## ⚙️ Konfiguration

### .env Datei

Erstelle eine `.env` Datei im Hauptverzeichnis (oder kopiere `.env.example`):

```env
# Discord Bot Token
DISCORD_TOKEN=dein_bot_token_hier

# txAdmin Einstellungen
RCON_HOST=127.0.0.1
TXADMIN_PORT=40120
TXADMIN_USERNAME=dein_txadmin_username
TXADMIN_PASSWORD=dein_txadmin_passwort

# Optional: Debug Modus
DEBUG=false
```

### txAdmin Benutzer einrichten

Dein txAdmin Account benötigt die **Console**-Berechtigung:

1. Öffne txAdmin Web-Interface
2. Gehe zu **Admin Manager**
3. Bearbeite deinen Account oder erstelle einen neuen
4. Aktiviere die **Console**-Berechtigung
5. Speichern

---

## 🎯 Verwendung

### Bot starten

**Windows (start.bat):**
```batch
start.bat
```

**Manuell:**
```bash
npm start
```

**Entwicklungsmodus (Auto-Restart):**
```bash
npm run dev
```

### RCON Befehl ausführen

1. Tippe `/rcon` in Discord
2. Wähle einen vorgeschlagenen Befehl oder tippe selbst
3. Drücke Enter
4. Der Bot führt den Befehl aus und zeigt die Ausgabe

### Beispiele

```
/rcon refresh          → Resources aktualisieren
/rcon resources        → Alle Resources anzeigen
/rcon players          → Online Spieler anzeigen
/rcon restart esx_menu → ESX Menu neustarten
/rcon stop esx_banking → Banking Resource stoppen
```

---

## 📝 Befehle

### Slash Command

| Befehl | Beschreibung |
|--------|--------------|
| `/rcon [befehl]` | Führt einen RCON-Befehl aus |

### Verfügbare RCON Befehle

| Befehl | Beschreibung |
|--------|--------------|
| `refresh` | Resources aktualisieren |
| `resources` | Alle Resources anzeigen |
| `players` | Online Spieler anzeigen |
| `restart [name]` | Resource neustarten |
| `stop [name]` | Resource stoppen |
| `start [name]` | Resource starten |
| `save` | Server speichern |
| `svgui` | Server GUI öffnen |
| `quit` | ⚠️ Server stoppen |

### Quick-Action Buttons

| Button | Beschreibung |
|--------|--------------|
| 🔄 Wiederholen | Führt den letzten Befehl erneut aus |
| 📦 Refresh | Führt `refresh` aus |
| 📋 Resources | Führt `resources` aus |
| 👥 Players | Führt `players` aus |

---

## 📁 Ordnerstruktur

```
fivem-rcon-discord-bot/
├── 📁 src/
│   ├── 📁 commands/
│   │   └── rcon.js             # RCON Slash Command
│   ├── 📁 services/
│   │   └── rconService.js      # txAdmin Verbindung
│   ├── 📁 utils/
│   │   └── logger.js           # Logging System
│   └── bot.js                  # Bot Hauptdatei
├── .env                        # Konfiguration (nicht im Git!)
├── .env.example                # Beispiel-Konfiguration
├── .gitignore                  # Git Ignore Datei
├── config.json                 # Zusätzliche Einstellungen
├── package.json                # Dependencies
├── install.bat                 # Windows Installer
├── start.bat                   # Windows Starter
├── LICENSE                     # MIT Lizenz
└── README.md                   # Diese Datei
```

---

## ❓ FAQ

### Der Bot reagiert nicht auf /rcon
- Prüfe ob der Bot online ist
- Prüfe ob der Bot auf deinem Server ist
- Warte 1-2 Minuten - Slash Commands brauchen manchmal Zeit zum Registrieren

### txAdmin Login fehlgeschlagen
- Prüfe Benutzername und Passwort in der `.env` Datei
- Stelle sicher, dass txAdmin läuft
- Prüfe ob der Port stimmt (Standard: 40120)
- Der Account braucht **Console**-Berechtigung!

### "TokenInvalid" Fehler
- Prüfe den Discord Token in der `.env` Datei
- Keine Anführungszeichen um den Token setzen
- Bei Bedarf neuen Token im Developer Portal generieren

### Socket.IO Verbindungsfehler
- txAdmin muss laufen
- Port 40120 muss erreichbar sein
- Bei Remote-Servern: Firewall prüfen

### "No such command" Fehler
- Der Befehl existiert nicht auf dem FiveM Server
- Verwende FiveM-spezifische Befehle
- Probiere: `refresh`, `resources`, `players`

### Befehl wird ausgeführt aber keine Ausgabe
- Manche Befehle haben keine Textausgabe
- Der Bot zeigt dann "✓ Befehl ausgeführt (keine Ausgabe)"

### Wie ändere ich den Bot-Status?
Bearbeite `src/bot.js` in der `ready` Event:
```javascript
client.user.setActivity('Dein Text', { type: 3 });
```

---

## 🎨 Anpassung

### Farben ändern

Die Farben sind in `src/commands/rcon.js` definiert:

| Status | Farbe | Hex-Code |
|--------|-------|----------|
| Erfolg | Grün | `0x57F287` |
| Fehler | Rot | `0xED4245` |

### Eigene Befehle zum Autocomplete hinzufügen

Bearbeite das `commands` Array in `src/commands/rcon.js`:

```javascript
const commands = [
    { name: '🔄 refresh - Resources aktualisieren', value: 'refresh' },
    { name: '📦 dein-befehl - Beschreibung', value: 'dein-befehl' },
    // ...
];
```

---

## 📄 Lizenz

Dieses Projekt steht unter der MIT Lizenz.

© 2024 Synzx - Alle Rechte vorbehalten.

---

## 💜 Support & Credits

**Entwickelt von Synzx**

Bei Fragen oder Problemen:
- Erstelle ein [Issue auf GitHub](https://github.com/dxe-synzx/fivem-rcon-discord-bot/issues)
- Discord: `zollfahndungsdienst`

### Credits

- [Discord.js](https://discord.js.org/) - Discord API Library
- [txAdmin](https://github.com/tabarra/txAdmin) - FiveM Server Management
- [Socket.IO](https://socket.io/) - Realtime Communication

Wenn dir das Projekt gefällt, lass gerne einen ⭐ da!

---

<div align="center">

**Made with 💜 by Synzx**

*FiveM RCON Discord Bot v1.0.0*

</div>