const {DataTypes} = require("sequelize");
const {getSequelizeInstance} = require("../databaseConnection");
const Contact = require("./contact");

const sequelize = getSequelizeInstance();

const ContactPhones = sequelize.define(
    "ContactPhones",
    {
        id: {
            type:DataTypes.INTEGER,
            primaryKey:true,
            autoIncrement: true
        },
        contactId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: Contact,
                key: 'id'
            }
        },
        phoneType: {    
            type: DataTypes.STRING(20),
            allowNull: false,
            validate: {
                isIn: [['primary', 'seconadry', 'work', 'mobile', 'home', 'other']]
            }
        },
        phoneNumber: {
            type: DataTypes.STRING(50),
            allowNull: false
        },
        isPrimary: {
            type: DataTypes.BOOLEAN,
            defaultValue:false
        }   
    },
    {
        tableName: 'contactPhones',
        timestamps: false
    }
)

module.exports = ContactPhones;