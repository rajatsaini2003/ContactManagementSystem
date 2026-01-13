// migrations/20240101000003-create-contact-phones.js
'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('contactPhones', {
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
      phoneType: {
        type: Sequelize.STRING(20),
        allowNull: false,
        validate: {
          isIn: [['primary', 'secondary', 'work', 'mobile', 'home', 'other']]
        }
      },
      phoneNumber: {
        type: Sequelize.STRING(50),
        allowNull: false
      },
      isPrimary: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('SYSDATETIME()')
      }
    });

    await queryInterface.addIndex('contactPhones', ['contactId'], {
      name: 'IDX_contactPhones_contactId'
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('contactPhones');
  }
};