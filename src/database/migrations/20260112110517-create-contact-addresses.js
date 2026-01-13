// migrations/20240101000005-create-contact-addresses.js
'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('contactAddresses', {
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
      addressType: {
        type: Sequelize.STRING(20),
        allowNull: false,
        validate: {
          isIn: [['home', 'work', 'other']]
        }
      },
      streetAddress: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      streetAddress2: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      city: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      stateProvince: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      postalCode: {
        type: Sequelize.STRING(20),
        allowNull: true
      },
      country: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('SYSDATETIME()')
      }
    });

    await queryInterface.addIndex('contactAddresses', ['contactId'], {
      name: 'IDX_contactAddresses_contactId'
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('contactAddresses');
  }
};