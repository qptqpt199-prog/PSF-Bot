'use strict';
const { ActivityType } = require('discord.js');

module.exports = {
  name: 'ready',
  once: true,
  async execute(client) {
    console.log(`✅ ${client.user.tag} đã online!`);
    console.log(`📊 Đang ở ${client.guilds.cache.size} server | ${client.commands.size} lệnh`);
    client.user.setActivity('🛡️ Bảo vệ máy chủ • /help', { type: ActivityType.Watching });
    // Đăng ký lại lệnh khi online (nếu chưa có)
    try {
      const { registerCommands } = require('../deploy-commands');
      await registerCommands(client);
    } catch (e) {
      console.error('[Deploy] lỗi đăng ký lệnh:', e.message);
    }
  },
};
