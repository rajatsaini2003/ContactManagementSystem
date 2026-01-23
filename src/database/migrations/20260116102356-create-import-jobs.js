'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('importJobs', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },

      userId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        },
        onDelete: 'CASCADE'
      },

      filePath: {
        type: Sequelize.STRING(500),
        allowNull: false
      },

      status: {
        type: Sequelize.STRING(50),
        allowNull: false,
        defaultValue: 'PENDING'
      },

      totalRows: {
        type: Sequelize.INTEGER,
        allowNull: true
      },

      processedRows: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0
      },

      failedRows: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0
      },

      startedAt: {
        type: Sequelize.DATE,
        allowNull: true
      },

      completedAt: {
        type: Sequelize.DATE,
        allowNull: true
      },

      errorFilePath: {
        type: Sequelize.STRING(500),
        allowNull: true
      },

      fileCleanedAt: {
        type: Sequelize.DATE,
        allowNull: true
      },

      errorFileCleanedAt: {
        type: Sequelize.DATE,
        allowNull: true
      },
      
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('GETDATE')
      },

      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('GETDATE')
      }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('importJobs');
  }
};
