const { DataTypes } = require("sequelize");
const { getSequelizeInstance } = require("../databaseConnection");

const sequelize = getSequelizeInstance();

const RefreshToken = sequelize.define(
    "RefreshToken",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        userId: {
            type: DataTypes.UUID,
            allowNull: false
        },
        tokenHash: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        expiresAt: {
            type: DataTypes.DATE,
            allowNull: false
        },
        revoked: {
            type: DataTypes.BOOLEAN,
            defaultValue: false
        },
        replacedByToken: {
            type: DataTypes.STRING(255)
        }
    },
    {
        timestamps: true,
        tableName: "refreshToken"
    }
);

module.exports = RefreshToken;
