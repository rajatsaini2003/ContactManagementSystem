const { Sequelize } = require('sequelize');
const config = require('../config/databaseConfig');

let sequelize;

function getSequelizeInstance() {
    if (!sequelize) {
        sequelize = new Sequelize(
            config.database,
            config.username,
            config.password,
            {
                host: config.host,
                port: config.port || 1433,
                dialect: config.dialect,
                dialectOptions: config.dialectOptions,
                logging: config.logging,
                pool: {
                    max: 5,
                    min: 0,
                    acquire: 30000,
                    idle: 10000
                }
            }
        );
    }
    return sequelize;
}

module.exports = { getSequelizeInstance };
