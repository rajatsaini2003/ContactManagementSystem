const {DataTypes} = require("sequelize");
const {getSequelizeInstance} = require("../databaseConnection");
const User = require("./user");
const ContactCategory= require('./contactCategory')
const sequelize = getSequelizeInstance();

const Contact = sequelize.define(
    "Contact",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        userId: {
            type: DataTypes.UUID,
            allowNull:false,
            references: {
                model: User,
                key: 'id'
            }
        },
        firstName: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        lastName: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        company: {
            type: DataTypes.STRING(100),
        },
        jobTitle: {
            type: DataTypes.STRING(100),
        },
        notes: {
            type: DataTypes.TEXT
        },
        isFavorite:{
            type: DataTypes.BOOLEAN,
            defaultValue: false
        },
        avatarUrl: {
            type: DataTypes.STRING(255)
        }
        
    },
    {
      tableName:'contacts',
        timestamps: true, // Automatically adds `createdAt` and `updatedAt` fields.
    }
)

module.exports = Contact;