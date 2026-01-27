const { QueryTypes } = require("sequelize");
const querires = require('../../utilities/sqlQueries/userQueries')
class UserRepository {
    constructor({ sequelize }) {
        this.sequelize = sequelize;
    }
    async findByEmail(email) {
        const [results] = await this.sequelize.query(
            querires.FIND_USER_BY_EMAIL
            ,
            {
                replacements: { email },
                type: QueryTypes.SELECT
            }
        );
        return results || null;
    }
    async create({ name, email, password }) {
        const [rows] = await this.sequelize.query(
            querires.CREATE_USER,
            {
                replacements: { email, name, password },
                type: QueryTypes.INSERT
            }
        );

        return rows?.[0] || null;
    }
}

module.exports = UserRepository;
