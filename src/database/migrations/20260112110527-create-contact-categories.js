// migrations/20240101000007-create-contact-categories.js
'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('contactCategories', {
      contactId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        primaryKey: true,
        references: {
          model: 'contacts',
          key: 'id'
        },
        onDelete: 'CASCADE'
      },
      categoryId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        primaryKey: true,
        references: {
          model: 'categories',
          key: 'id'
        },
        onDelete: 'NO ACTION'
      },
      assignedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('SYSDATETIME()')
      }
    });

    await queryInterface.addIndex('contactCategories', ['contactId'], {
      name: 'IDX_contactCategories_contactId'
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('contactCategories');
  }
};