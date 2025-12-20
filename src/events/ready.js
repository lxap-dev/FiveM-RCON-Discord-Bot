const { REST, Routes, Events } = require('discord.js');
const { createExplanatoryEmbed } = require('../utils/embedBuilder');
const { consoleLog } = require('../utils/logger');
const config = require('../../config.json');
const fs = require('fs');
const path = require('path');

module.exports = {
    name: Events.ClientReady,  // Geändert von 'ready' zu Events.ClientReady
    once: true,
    async execute(client) {
        consoleLog('success', `Bot eingeloggt als ${client.user.tag}`);

        // Slash Commands registrieren
        await registerCommands(client);

        // Erklär-Embed prüfen und senden
        await checkExplanatoryEmbed(client);

        consoleLog('success', 'Bot ist bereit!');
    }
};

async function registerCommands(client) {
    const commands = [];
    const commandsPath = path.join(__dirname, '..', 'commands');
    const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

    for (const file of commandFiles) {
        const command = require(path.join(commandsPath, file));
        if ('data' in command) {
            commands.push(command.data.toJSON());
        }
    }

    const rest = new REST({ version: '10' }).setToken(process.env.BOT_TOKEN);

    try {
        consoleLog('info', `Registriere ${commands.length} Slash-Commands...`);

        await rest.put(
            Routes.applicationGuildCommands(client.user.id, config.discord.guildID),
            { body: commands }
        );

        consoleLog('success', 'Slash-Commands erfolgreich registriert!');
    } catch (error) {
        consoleLog('error', `Fehler beim Registrieren der Commands: ${error.message}`);
    }
}

async function checkExplanatoryEmbed(client) {
    try {
        const channel = await client.channels.fetch(config.discord.commandChannelID);
        
        if (!channel) {
            consoleLog('warn', 'Command-Channel nicht gefunden!');
            return;
        }

        // Letzte 10 Nachrichten abrufen
        const messages = await channel.messages.fetch({ limit: 10 });
        
        // Prüfen ob Bot bereits ein Embed gesendet hat
        const botMessage = messages.find(msg => 
            msg.author.id === client.user.id && 
            msg.embeds.length > 0 &&
            msg.embeds[0].title === config.explanatoryEmbed.title
        );

        if (!botMessage) {
            consoleLog('info', 'Sende Erklär-Embed...');
            const embed = createExplanatoryEmbed();
            await channel.send({ embeds: [embed] });
            consoleLog('success', 'Erklär-Embed gesendet!');
        } else {
            consoleLog('info', 'Erklär-Embed bereits vorhanden.');
        }

    } catch (error) {
        consoleLog('error', `Fehler beim Prüfen des Erklär-Embeds: ${error.message}`);
    }
}