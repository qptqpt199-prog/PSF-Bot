'use strict';
require('dotenv').config();

const config = {
  token: process.env.DISCORD_TOKEN || '',
  clientId: process.env.CLIENT_ID || '',
  guildId: process.env.GUILD_ID || '',

  // Màu embed mặc định của bot
  colors: {
    success: 0x57f287,
    error: 0xed4245,
    warn: 0xfee75c,
    info: 0x5865f2,
    automod: 0xff8c00,
    protection: 0xeb459e,
  },

  // Danh sách từ cấm mặc định cho Anti Swear (có thể thêm/xoá bằng /automod words)
  defaultSwearWords: [
    'fuck', 'shit', 'bitch', 'asshole', 'bastard', 'dick', 'pussy',
    'nigger', 'nigga', 'faggot', 'retard', 'whore', 'slut',
    'đéo', 'lồn', 'cặc', 'đụ', 'chó', 'con chó', 'thằng chó',
  ],

  // Extension file nguy hiểm cho Anti Attachment
  blockedExtensions: ['.exe', '.bat', '.cmd', '.scr', '.js', '.vbs', '.jar', '.msi', '.com', '.pif', '.ps1'],

  // Danh sách tính năng AutoMod mà bot hỗ trợ (khớp với ECHO)
  automodFeatures: [
    'antiAd', 'antiLink', 'antiSwear', 'antiSpam', 'antiEveryone',
    'antiPing', 'antiGhostPing', 'antiBotAdd', 'antiCompromised',
    'antiEmoji', 'antiCaps', 'antiAttachment', 'antiMentionSpam', 'antiDuplicate',
  ],

  automodFeatureLabels: {
    antiAd: 'Anti Ad — chặn invite discord.gg',
    antiLink: 'Anti Link — chặn link http/https',
    antiSwear: 'Anti Swear — chặn từ tục',
    antiSpam: 'Anti Spam — chặn spam tin nhắn',
    antiEveryone: 'Anti Everyone — chặn @everyone/@here',
    antiPing: 'Anti Ping — chặn ping người được bảo vệ',
    antiGhostPing: 'Anti Ghost Ping — báo khi bị ghost ping',
    antiBotAdd: 'Anti Bot Add — ban bot lạ do người thường thêm',
    antiCompromised: 'Anti Compromised — mute khi nhắn vào kênh cảnh báo',
    antiEmoji: 'Anti Emoji — chặn spam emoji',
    antiCaps: 'Anti Caps — chặn viết HOA toàn bộ',
    antiAttachment: 'Anti Attachment — chặn file nguy hiểm',
    antiMentionSpam: 'Anti Mention Spam — chặn spam mention',
    antiDuplicate: 'Anti Duplicate — chặn gửi trùng tin nhắn',
  },
};

module.exports = config;
