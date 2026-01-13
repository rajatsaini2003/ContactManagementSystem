const {DataTypes} = require("sequelize");
const {getSequelizeInstance} = require("../databaseConnection");
const User = require("./user");

const sequelize = getSequelizeInstance();


const ContactAddress = sequelize.define(
    'ContactCategory',
    {
      contactId: {
        type: DataTypes.INTEGER,
        primaryKey: true
      },
      categoryId: {
        type: DataTypes.INTEGER,
        primaryKey: true
      },
      assignedAt: {
        type: DataTypes.DATE
      }
    },
    {
      tableName: 'contactCategories',
      timestamps: false
    }
  );
module.exports = ContactCategory;