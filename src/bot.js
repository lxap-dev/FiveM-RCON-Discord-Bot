require('dotenv').config();
const { Client, GatewayIntentBits, Collection, Events } = require('discord.js');
const fs = require('fs');
const path = require('path');
const logger = require('./utils/logger');

// Validate required environment variables
const requiredEnvVars = ['DISCORD_TOKEN', 'TXADMIN_USERNAME', 'TXADMIN_PASSWORD'];
const missingVars = requiredEnvVars.filter(v => !process.env[v]);

if (missingVars.length > 0) {
    console.error('═══════════════════════════════════════════════════════════');
    console.error(' ❌ Missing required environment variables:');
    missingVars.forEach(v => console.error(`    • ${v}`));
    console.error('');
    console.error(' Please copy .env.example to .env and fill in your values!');
    console.error('═══════════════════════════════════════════════════════════');
    process.exit(1);
}

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages
    ]
});

client.commands = new Collection();

// Load commands
const commandsPath = path.join(__dirname, 'commands');
if (fs.existsSync(commandsPath)) {
    const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

    for (const file of commandFiles) {
        const filePath = path.join(commandsPath, file);
        const command = require(filePath);
        
        if ('data' in command && 'execute' in command) {
            client.commands.set(command.data.name, command);
            logger.info(`Command loaded: ${command.data.name}`);
        }
    }
}

// Ready Event
client.once(Events.ClientReady, (c) => {
    logger.info(`Bot started as ${c.user.tag}`);
    logger.info(`Connected to ${c.guilds.cache.size} server(s)`);
    
    client.user.setActivity('FiveM Server', { type: 3 });
});

// Interaction Handler
client.on(Events.InteractionCreate, async (interaction) => {
    // Autocomplete
    if (interaction.isAutocomplete()) {
        const command = client.commands.get(interaction.commandName);
        if (command && command.autocomplete) {
            try {
                await command.autocomplete(interaction);
            } catch (error) {
                logger.error(`Autocomplete error: ${error.message}`);
            }
        }
        return;
    }

    // Button Interactions
    if (interaction.isButton()) {
        const customId = interaction.customId;
        
        if (customId.startsWith('rcon_')) {
            const rconCommand = client.commands.get('rcon');
            if (rconCommand && rconCommand.handleButton) {
                try {
                    await rconCommand.handleButton(interaction);
                } catch (error) {
                    logger.error(`Button error: ${error.message}`);
                    await interaction.reply({ 
                        content: '❌ Button action failed', 
                        ephemeral: true 
                    }).catch(() => {});
                }
            }
        }
        return;
    }

    // Slash Commands
    if (!interaction.isChatInputCommand()) return;

    const command = client.commands.get(interaction.commandName);
    if (!command) return;

    try {
        await command.execute(interaction);
    } catch (error) {
        logger.error(`Command error: ${error.message}`);
        
        const errorMessage = { 
            content: '❌ An error occurred while executing this command!', 
            ephemeral: true 
        };
        
        if (interaction.replied || interaction.deferred) {
            await interaction.followUp(errorMessage).catch(() => {});
        } else {
            await interaction.reply(errorMessage).catch(() => {});
        }
    }
});

// Login
client.login(process.env.DISCORD_TOKEN);