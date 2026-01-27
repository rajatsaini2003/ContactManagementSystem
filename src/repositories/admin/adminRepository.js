const { QueryTypes } = require("sequelize");
const adminQueries = require('../../utilities/sqlQueries/adminQueries');

class AdminRepository {
    constructor({ sequelize }) {
        this.sequelize = sequelize;
    }

    async getAllUsers() {
        const [rows] = await this.sequelize.query(
            adminQueries.GET_ALL_USERS,
        );

        return rows;
    }

    async findUserByEmail(email) {
        const [rows] = await this.sequelize.query(
            adminQueries.FIND_USER_BY_EMAIL,
            {
                replacements: { email },
                type: QueryTypes.SELECT
            }
        );
        return rows || null;
    }

    async findUserById(userId) {
        const [rows] = await this.sequelize.query(
            adminQueries.FIND_USER_BY_ID,
            {
                replacements: { userId },
                type: QueryTypes.SELECT
            }
        );
        return rows || null;
    }

    async findUserByEmailExcludingId(email, userId) {
        const [rows] = await this.sequelize.query(
            adminQueries.FIND_USER_BY_EMAIL_EXCLUDING_ID,
            {
                replacements: { email, userId },
                type: QueryTypes.SELECT
            }
        );
        return rows || null;
    }

    async createUser(userData) {
        const [rows] = await this.sequelize.query(
            adminQueries.CREATE_USER,
            {
                replacements: {
                    email: userData.email,
                    name: userData.name,
                    password: userData.password,
                    role: userData.role
                }
            }
        )
        return rows?.[0]||null;
    }
    async updateUser(userId , updateData){
        const [rows] = await this.sequelize.query(
            adminQueries.UPDATE_USER,
            {
                replacements: {
                    userId,
                    password: updateData.password?? null,
                    name: updateData.name?? null,
                    email: updateData.email?? null,
                    role: updateData.role?? null,
                    isActive: updateData.isActive?? null,
                }
            }
        )
        return rows?.[0]||null;
    }
    async getUserActivityLogs(userId){
        const rows = await this.sequelize.query(
            adminQueries.GET_USER_ACTIVITY_LOG,
            {
                replacements: {userId},
                type: QueryTypes.SELECT
            }
        );
        return rows;
    }
    async deleteUserById(userId) {
        const [rows] = await this.sequelize.query(
            adminQueries.DELETE_USER_BY_ID,
            {
            replacements: { userId }
            }
        );

        return rows.length > 0;
    }

}

module.exports = AdminRepository;
