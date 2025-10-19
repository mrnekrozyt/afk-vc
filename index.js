const { Client } = require('discord.js-selfbot-v13');
const { joinVoiceChannel } = require("@discordjs/voice");

const client = new Client({ checkUpdate: false });

const config = {
    Token: process.env.DISCORD_TOKEN,
    Guild: process.env.DISCORD_GUILD_ID,
    Channel: process.env.DISCORD_CHANNEL_ID
};

if (!config.Token || !config.Guild || !config.Channel) {
    console.error('Missing required environment variables:');
    if (!config.Token) console.error('  - DISCORD_TOKEN');
    if (!config.Guild) console.error('  - DISCORD_GUILD_ID');
    if (!config.Channel) console.error('  - DISCORD_CHANNEL_ID');
    console.error('\nPlease add these secrets in the Replit Secrets tab (lock icon).');
    process.exit(1);
}

client.on('ready', async () => {
    console.log(`Logged in as ${client.user.tag}!`);

    await joinVC(client, config);
});

client.on('voiceStateUpdate', async (oldState, newState) => {
    const oldVoice = oldState.channelId;
    const newVoice = newState.channelId;

    if (oldVoice !== newVoice) {
        if (!oldVoice) {
            // empty
        } else if (!newVoice) {
            if (oldState.member.id !== client.user.id) return;
            await joinVC(client, config);
        } else {
            if (oldState.member.id !== client.user.id) return;
            if (newVoice !== config.Channel) {
                await joinVC(client, config);
            }
        }
    }
});
client.login(config.Token);
// Copyright by sivvv0
async function joinVC(client, config) {
    const guild = client.guilds.cache.get(config.Guild);
    const voiceChannel = guild.channels.cache.get(config.Channel);
    const connection = joinVoiceChannel({
        channelId: voiceChannel.id,
        guildId: guild.id,
        adapterCreator: guild.voiceAdapterCreator,
        selfDeaf: false,
        selfMute: true
    });
}
