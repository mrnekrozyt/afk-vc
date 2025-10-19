# Discord Voice Channel Selfbot

## Overview
This is a Discord selfbot that automatically keeps a Discord account connected to a specific voice channel. It uses the `discord.js-selfbot-v13` library to maintain a persistent connection to a voice channel, automatically rejoining if disconnected.

**⚠️ Important Notes:**
- Selfbots are against Discord's Terms of Service
- Use at your own risk
- Replit has banned selfbots - consider using alternative hosting services like [nexcord](https://nexcord.com) or [waifly](https://waifly.com)

## Current State
- ✅ Node.js 20 installed
- ✅ Dependencies installed (discord.js-selfbot-v13 v3.7.1, @discordjs/voice, debug)
- ✅ Workflow configured to run the bot
- ✅ Configuration migrated to Replit Secrets
- ✅ Bot is running and connected to Discord

## Project Structure
```
.
├── index.js          # Main bot file
├── config.json       # Configuration file (Token, Guild ID, Channel ID)
├── package.json      # Node.js dependencies
└── README.md         # Original project documentation
```

## Configuration

The bot now uses Replit Secrets for secure credential storage. You need to add three secrets:

- `DISCORD_TOKEN` - Your Discord user token
- `DISCORD_GUILD_ID` - The ID of the Discord server
- `DISCORD_CHANNEL_ID` - The ID of the voice channel to join

### How to Get Your Token
1. Open Discord in your web browser
2. Press F12 to open Developer Tools
3. Go to the Application tab
4. Under Storage > Local Storage > https://discord.com
5. Find the "token" key and copy its value

### How to Get Guild and Channel IDs
1. Enable Developer Mode in Discord (User Settings > Advanced > Developer Mode)
2. Right-click on the server name and select "Copy ID" for Guild ID
3. Right-click on the voice channel and select "Copy ID" for Channel ID

## How It Works
- The bot logs in using the provided Discord token
- When ready, it joins the specified voice channel
- It monitors voice state updates
- If the bot gets disconnected, it automatically rejoins the channel
- The bot stays muted but not deafened in the voice channel

## Dependencies
The bot requires the following dependencies:
- `discord.js-selfbot-v13@3.7.1` - Discord selfbot library (latest version)
- `@discordjs/voice@^0.17.0` - Discord voice channel support
- `debug@^4.3.7` - Debugging utility required by voice dependencies

## Running the Bot
The bot is configured to run automatically via the Replit workflow. To start manually:
```bash
npm start
```

## Recent Changes (October 19, 2025)
- ✅ Installed Node.js 20.19.3 and Python 3.11 (for native builds)
- ✅ Installed system dependencies: libsodium, libtool, autoconf, automake, pkg-config, libopus
- ✅ Updated discord.js-selfbot-v13 from v2.15.0 to v3.7.1 (latest)
- ✅ Installed required dependencies: @discordjs/voice, debug
- ✅ Migrated configuration from config.json to Replit Secrets (DISCORD_TOKEN, DISCORD_GUILD_ID, DISCORD_CHANNEL_ID)
- ✅ Added config.json to .gitignore for security
- ✅ Configured workflow for automatic execution
- ✅ Bot successfully tested and running

## Known Issues
- The discord.js-selfbot-v13 package is no longer supported by its maintainer
- ⚠️ **WARNING**: Selfbots violate Discord's Terms of Service and can result in account bans
- Replit has officially banned selfbots - consider using alternative hosting services

## User Preferences
None documented yet.
