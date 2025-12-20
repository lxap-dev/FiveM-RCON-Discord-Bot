const { Events } = require('discord.js');
const { consoleLog } = require('../utils/logger');
const config = require('../../config.json');

module.exports = {
    name: Events.InteractionCreate,  // Geändert zu Events.InteractionCreate
    once: false,
    async execute(interaction, client) {
        if (!interaction.isChatInputCommand()) return;

        // Prüfen ob Befehl im richtigen Channel ausgeführt wird
        if (interaction.channelId !== config.discord.commandChannelID) {
            return interaction.reply({
                content: `❌ Dieser Befehl kann nur in <#${config.discord.commandChannelID}> verwendet werden!`,
                ephemeral: true
            });
        }

        const command = client.commands.get(interaction.commandName);

        if (!command) {
            consoleLog('warn', `Unbekannter Befehl: ${interaction.commandName}`);
            return;
        }

        try {
            await command.execute(interaction, client);
        } catch (error) {
            consoleLog('error', `Fehler bei Befehl ${interaction.commandName}: ${error.message}`);
            
            const errorMessage = {
                content: '❌ Ein Fehler ist aufgetreten!',
                ephemeral: true
            };

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    }
};