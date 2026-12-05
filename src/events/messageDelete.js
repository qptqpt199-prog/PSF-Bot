'use strict';
const { checkMessageDelete } = require('../automod/engine');

module.exports = {
  name: 'messageDelete',
  once: false,
  async execute(message) {
    try {
      await checkMessageDelete(message);
    } catch (err) {
      console.error('[AutoMod] messageDelete error:', err);
    }
  },
};
