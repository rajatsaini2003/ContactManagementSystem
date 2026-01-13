const {DataTypes} = require("sequelize");
const {getSequelizeInstance} = require("../databaseConnection");

const sequelize = getSequelizeInstance();

  const Category = sequelize.define(
    'Category',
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
      name: {
        type: DataTypes.STRING(100),
        allowNull: false
      },
      color: DataTypes.STRING(7),
      description: DataTypes.TEXT
    },
    {
      tableName: 'categories',
      timestamps: false
    }
  );

  return Category;

  module.exports = Category;