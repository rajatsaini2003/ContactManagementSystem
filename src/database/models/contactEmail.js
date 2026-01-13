const {DataTypes} = require("sequelize");
const {getSequelizeInstance} = require("../databaseConnection");

const sequelize = getSequelizeInstance();

  const ContactEmail = sequelize.define(
    'ContactEmail',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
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
      emailType: {
        type: DataTypes.STRING(20),
        allowNull: false,
        validate: {
          isIn: [['primary','secondary','work','personal','other']]
        }
      },
      emailAddress: {
        type: DataTypes.STRING(255),
        allowNull: false
      }
    },
    {
      tableName: 'contactEmails',
      timestamps: false
    }
  );

  return ContactEmail;

  module.exports = ContactEmail;
