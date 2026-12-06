'use strict';
const { SlashCommandBuilder, PermissionsBitField } = require('discord.js');
const { getGuildConfig } = require('../../store');
const { checkBotPermission, checkStaff } = require('../../utils/permissions');
const { successEmbed, errorEmbed } = require('../../utils/embeds');
const { unlockAllGuild } = require('../../automod/protection');
const { sendLog } = require('../../utils/logger');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('unlockall')
    .setDescription('Mở khoá toàn server (sau lockdown/raid/nuke)'),
  async execute(interaction) {
    const cfg = getGuildConfig(interaction.guild.id);
    if (!(await checkStaff(interaction, cfg))) return;
    if (!(await checkBotPermission(interaction, PermissionsBitField.Flags.ManageChannels))) return;
    await interaction.deferReply();
    await unlockAllGuild(interaction.guild, `Unlockall bởi ${interaction.user.tag}`);
    await sendLog(interaction.guild, cfg, '🔓 Unlock All', `**Bởi:** ${interaction.user}`, 0x57f287);
    await interaction.editReply({ embeds: [successEmbed('Đã unlock all', 'Đã mở khoá toàn bộ kênh text.')] });
  },
};
