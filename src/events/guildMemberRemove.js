'use strict';
const { onMemberLeave } = require('../automod/protection');
const { getGuildConfig } = require('../store');
const { sendLog } = require('../utils/logger');

module.exports = {
  name: 'guildMemberRemove',
  once: false,
  async execute(member) {
    const cfg = getGuildConfig(member.guild.id);
    await sendLog(member.guild, cfg, '➖ Member Leave', `**${member.user.tag}** (\`${member.user.id}\`)`, 0xed4245);
    try { await onMemberLeave(member); } catch {}
  },
};
