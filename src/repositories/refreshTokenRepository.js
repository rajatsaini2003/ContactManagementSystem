const { getSequelizeInstance } = require("../database/databaseConnection");
const sequelize = getSequelizeInstance();
const { QueryTypes } = require("sequelize");
const querires = require('../utilities/sqlQueries')
class RefreshTokenRepository{
    async create({ userId, tokenHash, expiresAt }){
        const [rows] = await sequelize.query(
            querires.createRefreshToken
            ,
            {
                replacements: { userId, tokenHash, expiresAt },
                type: QueryTypes.INSERT
            }
        );
        
        return rows?.[0] || null;
    }
}

module.exports = RefreshTokenRepository;