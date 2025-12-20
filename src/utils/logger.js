const { createLogEmbed } = require('./embedBuilder');
const config = require('../../config.json');
const fs = require('fs');
const path = require('path');

// Farben für Console
const colors = {
    reset: '\x1b[0m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    red: '\x1b[31m',
    blue: '\x1b[34m',
    gray: '\x1b[90m'
};

function getTimestamp() {
    return new Date().toLocaleString('en-US', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    });
}

const logger = {
    info(message) {
        console.log(`${colors.gray}${getTimestamp()}${colors.reset} ${colors.green}[INFO]${colors.reset} ${message}`);
    },

    warn(message) {
        console.log(`${colors.gray}${getTimestamp()}${colors.reset} ${colors.yellow}[WARN]${colors.reset} ${message}`);
    },

    error(message) {
        console.log(`${colors.gray}${getTimestamp()}${colors.reset} ${colors.red}[ERROR]${colors.reset} ${message}`);
    },

    debug(message) {
        if (process.env.DEBUG === 'true') {
            console.log(`${colors.gray}${getTimestamp()}${colors.reset} ${colors.blue}[DEBUG]${colors.reset} ${message}`);
        }
    }
};

async function logCommand(client, interaction, command, result, executionTime) {
    try {
        const logChannel = await client.channels.fetch(config.discord.logChannelID);
        
        if (!logChannel) {
            logger.warn('[Logger] Log-Channel nicht gefunden!');
            return;
        }

        const logEmbed = createLogEmbed(interaction.user, command, result, executionTime);
        await logChannel.send({ embeds: [logEmbed] });
        
    } catch (error) {
        logger.error(`[Logger] Fehler beim Loggen: ${error.message}`);
    }
}

module.exports = logger;