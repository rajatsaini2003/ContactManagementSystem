'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('userActivityLog', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },

      user_id: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: 'users',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
      },

      action_type: {
        type: Sequelize.STRING(30),
        allowNull: false
      },

      entity_type: {
        type: Sequelize.STRING(50),
        allowNull: true
      },

      entity_id: {
        type: Sequelize.STRING(100),
        allowNull: true
      },

      ip_address: {
        type: Sequelize.STRING(45), // IPv4 + IPv6
        allowNull: true
      },

      details: {
        type: Sequelize.TEXT,
        allowNull: true
      },

      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('SYSDATETIME()')
      }
    });

    // CHECK constraint for allowed action types
    await queryInterface.addConstraint('userActivityLog', {
      fields: ['action_type'],
      type: 'check',
      where: {
        action_type: [
          'login',
          'logout',
          'create',
          'update',
          'delete',
          'export',
          'import',
          'settings_change'
        ]
      },
      name: 'chk_user_activity_action_type'
    });

    // Indexes
    await queryInterface.addIndex('userActivityLog', ['user_id'], {
      name: 'idx_user_activity_user_id'
    });

    await queryInterface.addIndex('userActivityLog', ['action_type'], {
      name: 'idx_user_activity_action_type'
    });

    await queryInterface.addIndex('userActivityLog', ['created_at'], {
      name: 'idx_user_activity_created_at'
    });

    // Composite index for admin queries
    await queryInterface.addIndex(
      'userActivityLog',
      ['user_id', 'created_at'],
      { name: 'idx_user_activity_user_date' }
    );
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('userActivityLog');
  }
};
