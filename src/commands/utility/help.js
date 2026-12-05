'use strict';
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('help')
    .setDescription('Xem danh sách lệnh bảo vệ máy chủ'),
  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setTitle('🛡️ PSF-Bot — Lệnh bảo vệ máy chủ')
      .setColor(config.colors.protection)
      .setDescription('Bot kiểu ECHO, chỉ giữ tính năng bảo vệ. Không dùng database.')
      .addFields(
        { name: '⚙️ Cấu hình', value: '`/setup` — cấu hình tổng\n`/automod` — bật/tắt Anti-xxx, từ cấm, whitelist\n`/protection` — xem trạng thái bảo vệ\n`/whitelist` — miễn trừ kênh/user' },
        { name: '🔨 Moderation', value: '`/ban` `/tempban` `/softban` `/unban` `/kick`\n`/timeout` `/untimeout` `/warn` `/warnings` `/clearwarn`\n`/purge` `/slowmode` `/lock` `/unlock` `/lockdown` `/unlockall`' },
        { name: '🛡️ Bảo vệ (tự động)', value: 'Anti Ad, Anti Link, Anti Swear, Anti Spam, Anti Everyone, Anti Ping, Anti Ghost Ping, Anti Bot Add, Anti Compromised, Anti Emoji, Anti Caps, Anti Attachment, Anti Mention Spam, Anti Duplicate, Anti Raid, Anti Join Leave, Anti Alt, Anti Nuke, Captcha' },
        { name: 'ℹ️ Khác', value: '`/ping` `/help` `/invite`' },
      )
      .setTimestamp()
      .setFooter({ text: 'PSF-Bot • Không lưu data, restart = reset cấu hình' });
    await interaction.reply({ embeds: [embed], ephemeral: true });
  },
};
