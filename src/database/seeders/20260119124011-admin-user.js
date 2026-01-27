'use strict';
const dotenv = require('dotenv');
dotenv.config();
const adminPassword = process.env.ADMIN_PASSWORD;
const adminEmail = process.env.ADMIN_EMAIL;
const bcrypt = require('bcryptjs');
const {BCRYPT_ROUNDS} = require('../../config/constantsConfig')
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface) => {
    const hashedPassword = await bcrypt.hash(adminPassword, BCRYPT_ROUNDS);

    await queryInterface.bulkInsert('users', [
      {
        email: adminEmail,
        name: 'Admin User',
        password: hashedPassword,
        role: 'admin',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  down: async (queryInterface) => {
    await queryInterface.bulkDelete('users', {
      email: 'admin@email.com'
    });
  }
};
