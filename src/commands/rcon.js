const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const rconService = require('../services/rconService');
const logger = require('../utils/logger');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('rcon')
        .setDescription('Execute an RCON command on the FiveM server')
        .addStringOption(option =>
            option.setName('command')
                .setDescription('The RCON command to execute')
                .setRequired(true)
                .setAutocomplete(true)),

    async autocomplete(interaction) {
        const focusedValue = interaction.options.getFocused().toLowerCase();
        
        const commands = [
            { name: '🔄 refresh - Refresh resources', value: 'refresh' },
            { name: '📦 resources - List all resources', value: 'resources' },
            { name: '👥 players - Show online players', value: 'players' },
            { name: '🔁 restart [name] - Restart a resource', value: 'restart ' },
            { name: '⏹️ stop [name] - Stop a resource', value: 'stop ' },
            { name: '▶️ start [name] - Start a resource', value: 'start ' },
            { name: '💾 save - Save server', value: 'save' },
            { name: '📊 svgui - Server GUI', value: 'svgui' },
            { name: '🔌 quit - Stop server', value: 'quit' },
        ];

        const filtered = commands.filter(cmd => 
            cmd.name.toLowerCase().includes(focusedValue) || 
            cmd.value.toLowerCase().includes(focusedValue)
        );

        await interaction.respond(filtered.slice(0, 25));
    },

    async execute(interaction) {
        const command = interaction.options.getString('command');
        
        logger.info(`${interaction.user.username} executed: ${command}`);

        await interaction.deferReply();

        try {
            const startTime = Date.now();
            const result = await rconService.executeCommand(command);
            const executionTime = Date.now() - startTime;

            if (result.success) {
                const embed = createSuccessEmbed(command, result.response, interaction.user, executionTime);
                const buttons = createButtons(command);
                await interaction.editReply({ embeds: [embed], components: buttons });
            } else {
                const embed = createErrorEmbed(command, result.error, interaction.user);
                const buttons = createRetryButton(command);
                await interaction.editReply({ embeds: [embed], components: buttons });
            }
        } catch (error) {
            logger.error(`RCON error: ${error.message}`);
            const embed = createErrorEmbed(command, error.message, interaction.user);
            await interaction.editReply({ embeds: [embed] });
        }
    },

    async handleButton(interaction) {
        const [action, ...cmdParts] = interaction.customId.split(':');
        const cmd = cmdParts.join(':');
        
        await interaction.deferUpdate();
        
        let commandToRun = '';
        
        switch(action) {
            case 'rcon_retry': commandToRun = cmd; break;
            case 'rcon_refresh': commandToRun = 'refresh'; break;
            case 'rcon_resources': commandToRun = 'resources'; break;
            case 'rcon_players': commandToRun = 'players'; break;
            default: return;
        }
        
        const startTime = Date.now();
        const result = await rconService.executeCommand(commandToRun);
        const executionTime = Date.now() - startTime;
        
        if (result.success) {
            const embed = createSuccessEmbed(commandToRun, result.response, interaction.user, executionTime);
            const buttons = createButtons(commandToRun);
            await interaction.editReply({ embeds: [embed], components: buttons });
        } else {
            const embed = createErrorEmbed(commandToRun, result.error, interaction.user);
            const buttons = createRetryButton(commandToRun);
            await interaction.editReply({ embeds: [embed], components: buttons });
        }
    }
};

// ═══════════════════════════════════════════════════════════════
// EMBED BUILDERS
// ═══════════════════════════════════════════════════════════════

function createSuccessEmbed(command, response, user, executionTime) {
    const icon = getCommandIcon(command);
    const output = formatResponse(response, command);
    const timestamp = Math.floor(Date.now() / 1000);
    
    const embed = new EmbedBuilder()
        .setColor(0x57F287)
        .setTitle(`${icon} Command Executed`)
        .setDescription(`\`\`\`bash\n$ ${command}\n\`\`\``)
        .setTimestamp()
        .setFooter({ 
            text: `${user.username} • ${executionTime}ms`, 
            iconURL: user.displayAvatarURL() 
        });

    // Server Ausgabe
    if (output && output.length > 0) {
        if (output.length > 950) {
            const chunks = splitText(output, 950);
            chunks.forEach((chunk, i) => {
                embed.addFields({
                    name: i === 0 ? '📤 Server Output' : '\u200b',
                    value: `\`\`\`\n${chunk}\n\`\`\``,
                    inline: false
                });
            });
        } else {
            embed.addFields({
                name: '📤 Server Output',
                value: `\`\`\`\n${output}\n\`\`\``,
                inline: false
            });
        }
    } else {
        embed.addFields({
            name: '📤 Server Output',
            value: '```\n✓ Command executed (no output)\n```',
            inline: false
        });
    }

    // Status Bar
    embed.addFields({
        name: '\u200b',
        value: `✅ **Success** • 📝 ${output?.length || 0} chars • <t:${timestamp}:R>`,
        inline: false
    });

    return embed;
}

function createErrorEmbed(command, error, user) {
    const timestamp = Math.floor(Date.now() / 1000);
    
    return new EmbedBuilder()
        .setColor(0xED4245)
        .setTitle('❌ Command Failed')
        .setDescription(`\`\`\`bash\n$ ${command}\n\`\`\``)
        .addFields(
            {
                name: '⚠️ Error',
                value: `\`\`\`diff\n- ${error || 'Unknown error'}\n\`\`\``,
                inline: false
            },
            {
                name: '💡 Possible Solutions',
                value: [
                    '> `1.` Check command syntax',
                    '> `2.` Verify server is running', 
                    '> `3.` Check txAdmin connection'
                ].join('\n'),
                inline: false
            },
            {
                name: '\u200b',
                value: `❌ **Failed** • <t:${timestamp}:R>`,
                inline: false
            }
        )
        .setTimestamp()
        .setFooter({ 
            text: user.username, 
            iconURL: user.displayAvatarURL() 
        });
}

// ═══════════════════════════════════════════════════════════════
// BUTTONS
// ═══════════════════════════════════════════════════════════════

function createButtons(command) {
    const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
            .setCustomId(`rcon_retry:${command}`)
            .setLabel('Retry')
            .setStyle(ButtonStyle.Success)
            .setEmoji('🔄'),
        new ButtonBuilder()
            .setCustomId('rcon_refresh:')
            .setLabel('Refresh')
            .setStyle(ButtonStyle.Primary)
            .setEmoji('📦'),
        new ButtonBuilder()
            .setCustomId('rcon_resources:')
            .setLabel('Resources')
            .setStyle(ButtonStyle.Secondary)
            .setEmoji('📋'),
        new ButtonBuilder()
            .setCustomId('rcon_players:')
            .setLabel('Players')
            .setStyle(ButtonStyle.Secondary)
            .setEmoji('👥')
    );

    return [row];
}

function createRetryButton(command) {
    const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
            .setCustomId(`rcon_retry:${command}`)
            .setLabel('Retry')
            .setStyle(ButtonStyle.Danger)
            .setEmoji('🔄'),
        new ButtonBuilder()
            .setCustomId('rcon_refresh:')
            .setLabel('Refresh')
            .setStyle(ButtonStyle.Secondary)
            .setEmoji('📦')
    );

    return [row];
}

// ═══════════════════════════════════════════════════════════════
// UTILITIES
// ═══════════════════════════════════════════════════════════════

function getCommandIcon(command) {
    const cmd = command.toLowerCase().split(' ')[0];
    const icons = {
        'refresh': '🔄', 'resources': '📦', 'players': '👥',
        'restart': '🔁', 'stop': '⏹️', 'start': '▶️',
        'save': '💾', 'quit': '🔌', 'kick': '👢',
        'ban': '🔨', 'svgui': '📊', 'say': '💬'
    };
    return icons[cmd] || '⚡';
}

function formatResponse(response, command) {
    if (!response) return '';
    
    let text = response
        // ANSI Codes
        .replace(/\x1b\[[0-9;]*m/g, '')
        .replace(/\[([0-9;]+)m/g, '')
        .replace(/\x1b\[K/g, '')
        // FiveM Farbcodes
        .replace(/\^\d/g, '')
        // txAdmin Marker
        .replace(/\{§[a-f0-9]+\}/g, '')
        // Prefix Boxen
        .replace(/║[^║]*║\s*/g, '')
        // Die eckigen Klammern mit Leerzeichen formatieren
        .replace(/\[\s+/g, '[')
        .replace(/\s+\]/g, ']');
    
    // Zeilen bereinigen und Befehl-Echo entfernen
    const cmdLower = command.toLowerCase().trim();
    const lines = text.split('\n')
        .map(l => l.trim())
        .filter(l => {
            if (l.length === 0) return false;
            if (l.toLowerCase() === cmdLower) return false;
            return true;
        });
    
    return lines.join('\n').trim();
}

function splitText(text, maxLen) {
    const chunks = [];
    const lines = text.split('\n');
    let current = '';
    
    for (const line of lines) {
        if ((current + line + '\n').length > maxLen) {
            if (current) chunks.push(current.trim());
            current = line + '\n';
        } else {
            current += line + '\n';
        }
    }
    
    if (current.trim()) chunks.push(current.trim());
    return chunks.slice(0, 3);
}