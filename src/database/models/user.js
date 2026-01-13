const {DataTypes} = require("sequelize");
const {getSequelizeInstance} = require("../databaseConnection");
const { ROLES } = require("../../helpers/roleConstant");

const sequelize = getSequelizeInstance();

const User = sequelize.define(
    "User",
    {
        id: {
            type: DataTypes.UUID,
            primaryKey: true,
            defaultValue: DataTypes.UUIDV4
        }, 
        email: {
            type: DataTypes.STRING(255),
            allowNull: false,
            unique: true
        },
        name: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        password:{
            type: DataTypes.STRING(255),
            allowNull: false
        },
        role: {
            type: DataTypes.STRING(20),
            defaultValue: ROLES.USER,
            allowNull: false,
            validate: {
                isIn: [Object.values(ROLES)]
            }
        },
        isActive: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        },
    },
    {
        tableName: 'users',
        timestamps: true, // Automatically adds `createdAt` and `updatedAt` fields.
    }
)

module.exports = User;