'use strict';
/**
 * Đăng ký Slash Commands lên Discord.
 * Chạy: npm run deploy
 * Nếu có GUILD_ID trong .env -> đăng ký cho 1 server (nhanh, để test).
 * Không có -> đăng ký global (mất tới 1 giờ mới hiện).
 */
const fs = require('fs');
const path = require('path');
const { REST, Routes } = require('discord.js');
const config = require('./config');

function collectCommands(dir, out = []) {
  const absDir = path.resolve(dir);
  for (const file of fs.readdirSync(absDir)) {
    const full = path.join(absDir, file);
    if (fs.lstatSync(full).isDirectory()) {
      collectCommands(full, out);
    } else if (file.endsWith('.js')) {
      const cmd = require(full);
      if (cmd.data) out.push(cmd.data.toJSON());
    }
  }
  return out;
}

async function registerCommands(client) {
  if (!config.clientId) {
    console.warn('⚠️ Chưa có CLIENT_ID trong .env — bỏ qua đăng ký lệnh.');
    return;
  }
  const commands = collectCommands(path.join(__dirname, 'commands'));
  const rest = new REST({ version: '10' }).setToken(config.token || (client && client.token) || '');
  if (!rest.token) {
    console.warn('⚠️ Chưa có token — bỏ qua đăng ký lệnh.');
    return;
  }
  try {
    if (config.guildId) {
      await rest.put(Routes.applicationGuildCommands(config.clientId, config.guildId), { body: commands });
      console.log(`✅ Đã đăng ký ${commands.length} lệnh cho server ${config.guildId}`);
    } else {
      await rest.put(Routes.applicationCommands(config.clientId), { body: commands });
      console.log(`✅ Đã đăng ký ${commands.length} lệnh global (có thể mất tới 1 giờ để hiện)`);
    }
  } catch (err) {
    console.error('❌ Lỗi đăng ký lệnh:', err.message);
  }
}

// Chạy trực tiếp: node src/deploy-commands.js
if (require.main === module) {
  if (!config.token || !config.clientId) {
    console.error('❌ Cần DISCORD_TOKEN và CLIENT_ID trong .env');
    process.exit(1);
  }
  registerCommands(null).then(() => process.exit(0));
}

module.exports = { registerCommands, collectCommands };
