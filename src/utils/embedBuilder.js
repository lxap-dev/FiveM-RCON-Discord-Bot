const { EmbedBuilder } = require('discord.js');
const config = require('../../config.json');

function hexToInt(hex) {
    return parseInt(hex.replace('#', ''), 16);
}

function createSuccessEmbed(command, response, executionTime) {
    const truncatedResponse = response.length > config.settings.maxResponseLength 
        ? response.substring(0, config.settings.maxResponseLength) + '...' 
        : response;

    return new EmbedBuilder()
        .setColor(hexToInt(config.embed.successColor))
        .setTitle('✅ Befehl erfolgreich ausgeführt')
        .addFields(
            { 
                name: '📝 Befehl', 
                value: `\`\`\`${command}\`\`\``, 
                inline: false 
            },
            { 
                name: '📤 Antwort', 
                value: `\`\`\`${truncatedResponse || 'Keine Rückgabe'}\`\`\``, 
                inline: false 
            },
            { 
                name: '⏱️ Ausführungszeit', 
                value: `${executionTime}ms`, 
                inline: true 
            }
        )
        .setTimestamp()
        .setFooter({ text: 'FiveM RCON Bot' });
}

function createErrorEmbed(command, error) {
    return new EmbedBuilder()
        .setColor(hexToInt(config.embed.errorColor))
        .setTitle('❌ Fehler bei der Ausführung')
        .addFields(
            { 
                name: '📝 Befehl', 
                value: `\`\`\`${command}\`\`\``, 
                inline: false 
            },
            { 
                name: '⚠️ Fehler', 
                value: `\`\`\`${error}\`\`\``, 
                inline: false 
            }
        )
        .setTimestamp()
        .setFooter({ text: 'FiveM RCON Bot' });
}

function createExplanatoryEmbed() {
    const embedConfig = config.explanatoryEmbed;
    
    const embed = new EmbedBuilder()
        .setColor(hexToInt(config.embed.color))
        .setTitle(embedConfig.title)
        .setDescription(embedConfig.description)
        .setTimestamp()
        .setFooter({ text: embedConfig.footer.text });

    for (const field of embedConfig.fields) {
        embed.addFields({
            name: field.name,
            value: field.value,
            inline: field.inline
        });
    }

    return embed;
}

function createLogEmbed(user, command, result, executionTime) {
    const color = result.success 
        ? hexToInt(config.embed.successColor) 
        : hexToInt(config.embed.errorColor);
    
    const status = result.success ? '✅ Erfolgreich' : '❌ Fehlgeschlagen';

    return new EmbedBuilder()
        .setColor(color)
        .setTitle('📋 RCON Befehlsprotokoll')
        .addFields(
            { 
                name: '👤 Benutzer', 
                value: `${user.tag} (${user.id})`, 
                inline: true 
            },
            { 
                name: '📊 Status', 
                value: status, 
                inline: true 
            },
            { 
                name: '⏱️ Ausführungszeit', 
                value: `${executionTime}ms`, 
                inline: true 
            },
            { 
                name: '📝 Befehl', 
                value: `\`\`\`${command}\`\`\``, 
                inline: false 
            },
            { 
                name: '📤 Antwort', 
                value: `\`\`\`${result.response?.substring(0, 500) || 'Keine Rückgabe'}\`\`\``, 
                inline: false 
            }
        )
        .setTimestamp()
        .setFooter({ text: 'FiveM RCON Bot • Protokoll' });
}

module.exports = {
    createSuccessEmbed,
    createErrorEmbed,
    createExplanatoryEmbed,
    createLogEmbed
};