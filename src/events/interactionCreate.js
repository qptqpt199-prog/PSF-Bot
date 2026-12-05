'use strict';
const { handleVerifyButton, handleVerifyModal } = require('../automod/captcha');

module.exports = {
  name: 'interactionCreate',
  once: false,
  async execute(interaction) {
    // Nút Verify (Captcha)
    if (interaction.isButton() && interaction.customId.startsWith('verify:')) {
      try { await handleVerifyButton(interaction); } catch (e) { console.error('[Captcha] button error:', e); }
      return;
    }
    // Modal Captcha
    if (interaction.isModalSubmit() && interaction.customId.startsWith('verify_modal:')) {
      try { await handleVerifyModal(interaction); } catch (e) { console.error('[Captcha] modal error:', e); }
      return;
    }
    // Slash Commands
    if (!interaction.isChatInputCommand()) return;
    const command = interaction.client.commands.get(interaction.commandName);
    if (!command) return;
    try {
      await command.execute(interaction);
    } catch (err) {
      console.error(`[Command] ${interaction.commandName} error:`, err);
      try {
        if (interaction.replied || interaction.deferred) {
          await interaction.followUp({ content: '❌ Đã xảy ra lỗi khi chạy lệnh này.', ephemeral: true });
        } else {
          await interaction.reply({ content: '❌ Đã xảy ra lỗi khi chạy lệnh này.', ephemeral: true });
        }
      } catch {}
    }
  },
};
