// migrations/20240101000009-add-additional-indexes.js
'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addIndex('contacts', ['userId', 'createdAt'], {
      name: 'IDX_contacts_userId_createdAt',
      order: [['userId', 'ASC'], ['createdAt', 'DESC']]
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeIndex('contacts', 'IDX_contacts_userId_createdAt');
  }
};