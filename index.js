require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');

const TOKEN = process.env.BOT_TOKEN;
const TARGET_ID = process.env.TARGET_ID;

if (!TOKEN || !TARGET_ID) {
    console.error('Missing BOT_TOKEN or TARGET_ID in .env file');
    process.exit(1);
}

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.once('ready', () => {
    console.log(`Logged in as ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
    try {
        if (!message.author) return;
        if (message.author.bot) return;

        // React to the target user
        if (message.author.id === TARGET_ID) {
            await message.react('💀');
        }

        // Test command
        if (message.content === '!hello') {
            message.reply('Hello there!');
        }

    } catch (err) {
        console.error('Error handling message:', err);
    }
});

client.login(TOKEN);