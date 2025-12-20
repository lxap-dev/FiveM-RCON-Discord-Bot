const rconService = require('../services/rconService');
const { createSuccessEmbed, createErrorEmbed } = require('../utils/embedBuilder');
const logger = require('../utils/logger');

async function handleRconCommand(interaction, command, client) {
    const startTime = Date.now();
    
    try {
        const result = await rconService.executeCommand(command);
        const executionTime = Date.now() - startTime;

        // Log den Befehl
        await logger.logCommand(client, interaction, command, result, executionTime);

        if (result.success) {
            return createSuccessEmbed(command, result.response, executionTime);
        } else {
            return createErrorEmbed(command, result.error || result.response);
        }
    } catch (error) {
        console.error('[RCON Handler] Fehler:', error);
        return createErrorEmbed(command, error.message);
    }
}

module.exports = { handleRconCommand };