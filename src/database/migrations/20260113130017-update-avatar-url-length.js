'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.changeColumn('contacts', 'avatarUrl', {
      type: Sequelize.TEXT,
      allowNull: true
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.changeColumn('contacts', 'avatarUrl', {
      type: Sequelize.STRING(255),
      allowNull: true
    });
  }
};
