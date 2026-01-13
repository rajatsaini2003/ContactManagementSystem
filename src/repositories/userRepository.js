const { getSequelizeInstance } = require("../database/databaseConnection");
const sequelize = getSequelizeInstance();
const { QueryTypes } = require("sequelize");
const querires = require('../utilities/sqlQueries')
class UserRepository {
    async findByEmail(email) {
        const [results] = await sequelize.query(
            querires.findUserByEmail
            ,
            {
                replacements: { email },
                type: sequelize.QueryTypes.SELECT
            }
        );
        return results || null;
    }
    async create({ name, email, password }) {
        const [rows] = await sequelize.query(
            querires.createUser,
            {
                replacements: { email, name, password },
                type: QueryTypes.INSERT
            }
        );

        return rows?.[0] || null;
    }
}

module.exports = UserRepository;
