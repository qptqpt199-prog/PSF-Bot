'use strict';
/**
 * PSF-Bot — Discord bot kiểu ECHO, chỉ giữ tính năng bảo vệ máy chủ.
 * Không dùng database. Cấu hình lưu trong RAM, restart = reset.
 */

const fs = require('fs');
const path = require('path');
const { Client, GatewayIntentBits, Collection, Partials } = require('discord.js');
const config = require('./config');
const { registerAuditLog } = require('./events/auditLog');

if (!config.token) {
  console.error('❌ Chưa có DISCORD_TOKEN trong file .env — hãy copy .env.example thành .env rồi điền token.');
  process.exit(1);
}

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildBans,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.GuildEmojisAndStickers,
    GatewayIntentBits.GuildInvites,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.AutoModerationConfiguration,
    GatewayIntentBits.AutoModerationExecution,
  ],
  partials: [Partials.Message, Partials.Channel, Partials.GuildMember],
});

// Load commands (đệ quy thư mục commands)
client.commands = new Collection();
function loadCommands(dir) {
  for (const file of fs.readdirSync(dir)) {
    const full = path.join(dir, file);
    if (fs.lstatSync(full).isDirectory()) {
      loadCommands(full);
    } else if (file.endsWith('.js')) {
      const cmd = require(full);
      if (cmd.data && cmd.execute) {
        client.commands.set(cmd.data.name, cmd);
        console.log(`📝 Lệnh: /${cmd.data.name}`);
      }
    }
  }
}
loadCommands(path.join(__dirname, 'commands'));

// Load events
function loadEvents(dir) {
  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith('.js')) continue;
    const event = require(path.join(dir, file));
    if (event.once) {
      client.once(event.name, (...args) => event.execute(...args, client));
    } else {
      client.on(event.name, (...args) => event.execute(...args, client));
    }
    console.log(`🎧 Event: ${event.name}`);
  }
}
loadEvents(path.join(__dirname, 'events'));

// Anti Nuke (audit log)
registerAuditLog(client);

// Error handling
client.on('error', (err) => console.error('[Client error]', err));
process.on('unhandledRejection', (err) => console.error('[UnhandledRejection]', err));

client.login(config.token);
