require('dotenv').config();

module.exports = {
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  host: process.env.DB_SERVER,
  port: process.env.DB_PORT || 1433,
  dialect: "mssql",
  dialectOptions: {
    encrypt: true,
    trustServerCertificate: false
  },
  logging: false,
};