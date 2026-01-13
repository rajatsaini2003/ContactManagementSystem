const {DataTypes} = require("sequelize");
const {getSequelizeInstance} = require("../databaseConnection");

const sequelize = getSequelizeInstance();

  const ContactAddress = sequelize.define(
    'ContactAddress',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      contactId: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      addressType: {
        type: DataTypes.STRING(20),
        allowNull: false,
        validate: {
          isIn: [['home','work','other']]
        }
      },
      streetAddress: DataTypes.STRING(255),
      streetAddress2: DataTypes.STRING(255),
      city: DataTypes.STRING(100),
      stateProvince: DataTypes.STRING(100),
      postalCode: DataTypes.STRING(20),
      country: DataTypes.STRING(100)
    },
    {
      tableName: 'contactAddresses',
      timestamps: false
    }
  );

  return ContactAddress;
module.exports = ContactAddress;
