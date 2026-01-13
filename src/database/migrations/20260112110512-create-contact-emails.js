// migrations/20240101000004-create-contact-emails.js
'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('contactEmails', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      contactId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'contacts',
          key: 'id'
        },
        onDelete: 'CASCADE'
      },
      emailType: {
        type: Sequelize.STRING(20),
        allowNull: false,
        validate: {
          isIn: [['primary', 'secondary', 'work', 'personal', 'other']]
        }
      },
      emailAddress: {
        type: Sequelize.STRING(255),
        allowNull: false
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('SYSDATETIME()')
      }
    });

    await queryInterface.addIndex('contactEmails', ['contactId'], {
      name: 'IDX_contactEmails_contactId'
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('contactEmails');
  }
};