<div align="center">

# 🎮 FiveM RCON Discord Bot

[![Discord.js](https://img.shields.io/badge/discord.js-v14-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.js.org/)
[![Node.js](https://img.shields.io/badge/node.js-v18+-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![License](https://img.shields.io/badge/license-MIT-green?style=for-the-badge)](LICENSE)
[![txAdmin](https://img.shields.io/badge/txAdmin-v8+-orange?style=for-the-badge)](https://github.com/tabarra/txAdmin)

**Control your FiveM server directly from Discord!**

[Installation](#-installation) •
[Configuration](#%EF%B8%8F-configuration) •
[Commands](#-commands) •
[Features](#-features)

---

</div>

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🔌 **txAdmin v8 Support** | Full support for txAdmin v8 with Socket.IO |
| 💬 **Slash Commands** | Modern Discord slash commands with autocomplete |
| 🎨 **Beautiful Embeds** | Clean and color-coded output messages |
| 🔘 **Interactive Buttons** | Quick-action buttons for common commands |
| ⚡ **Real-time Output** | Server responses directly in Discord |
| 🔒 **Secure** | No direct RCON ports needed |

---

## 📋 Requirements

- **Node.js** v18 or higher
- **npm** (comes with Node.js)
- **Discord Bot** with slash command permissions
- **FiveM Server** with txAdmin v8+
- **txAdmin Account** with console permission

---

## 🚀 Installation

### Automatic Installation (Recommended)

```batch
# Run install.bat
install.bat
```

The script will guide you through all steps!

### Manual Installation

```bash
# 1. Install dependencies
npm install

# 2. Create .env file
copy .env.example .env

# 3. Edit .env file with your credentials
notepad .env

# 4. Start the bot
npm start
```

---

## ⚙️ Configuration

Create a `.env` file in the root directory:

```env
# Discord Bot Token
DISCORD_TOKEN=your_discord_bot_token

# txAdmin Settings
RCON_HOST=127.0.0.1
TXADMIN_PORT=40120
TXADMIN_USERNAME=your_username
TXADMIN_PASSWORD=your_password

# Optional
DEBUG=false
```

### Creating a Discord Bot

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Click **"New Application"**
3. Go to **"Bot"** → **"Add Bot"**
4. Copy the **Token**
5. Enable under **"Privileged Gateway Intents"**:
   - ✅ Server Members Intent
   - ✅ Message Content Intent
6. Go to **"OAuth2"** → **"URL Generator"**
7. Select:
   - Scopes: `bot`, `applications.commands`
   - Bot Permissions: `Send Messages`, `Embed Links`, `Use Slash Commands`
8. Copy the URL and invite the bot to your server

---

## 📝 Commands

### `/rcon [command]`

Execute an RCON command on the server.

| Command | Description |
|---------|-------------|
| `/rcon refresh` | Refresh resources |
| `/rcon resources` | List all resources |
| `/rcon players` | Show online players |
| `/rcon restart [name]` | Restart a resource |
| `/rcon stop [name]` | Stop a resource |
| `/rcon start [name]` | Start a resource |
| `/rcon save` | Save server |
| `/rcon quit` | ⚠️ Stop server |

### Quick-Action Buttons

After each command, interactive buttons appear:

- 🔄 **Retry** - Execute the command again
- 📦 **Refresh** - Refresh resources
- 📋 **Resources** - Show resource list
- 👥 **Players** - Show player list

---

## 📁 Project Structure

```
fivem-rcon-discord-bot/
├── 📁 src/
│   ├── 📁 commands/
│   │   └── rcon.js          # RCON slash command
│   ├── 📁 services/
│   │   └── rconService.js   # txAdmin connection
│   ├── 📁 utils/
│   │   └── logger.js        # Logging system
│   └── bot.js               # Bot entry point
├── .env                     # Configuration (not in git!)
├── .env.example             # Example configuration
├── config.json              # Additional settings
├── package.json             # Dependencies
├── install.bat              # Installation script
├── start.bat                # Start script
└── README.md                # This file
```

---

## 🔧 Troubleshooting

<details>
<summary>❌ "TokenInvalid" Error</summary>

- Check the Discord token in your `.env` file
- Make sure there are no quotes around the token
- Generate a new token in the Developer Portal if needed

</details>

<details>
<summary>❌ txAdmin Login Failed</summary>

- Verify username and password
- Make sure txAdmin is running
- Check the port (default: 40120)
- The txAdmin account needs console permission

</details>

<details>
<summary>❌ Socket.IO Connection Error</summary>

- txAdmin must be running
- Port 40120 must be accessible
- For remote servers: check firewall settings

</details>

<details>
<summary>❌ "No such command"</summary>

- The command doesn't exist on the FiveM server
- Use FiveM-specific commands (not Source RCON)
- Try: `refresh`, `resources`, `players`

</details>

---

## 📄 License

MIT License - See [LICENSE](LICENSE) file

---

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first.

---

## 👤 Author

**Synzx**

- GitHub: [@dpx-synzx](https://github.com/dpx-synzx)
- Discord: `zollfahndungsdienst`

---

## 💖 Credits

- [Discord.js](https://discord.js.org/) - Discord API Library
- [txAdmin](https://github.com/tabarra/txAdmin) - FiveM Server Management
- [Socket.IO](https://socket.io/) - Realtime Communication

---

<div align="center">

**Made with ❤️ by Synzx for the FiveM Community**

⭐ Star this repo if you find it useful!

</div>