const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "profile_db",        // DB name (create this in MySQL Workbench)
  "root",               // your MySQL username
  "Pronomi",      // your MySQL password
  {
    host: "localhost",
    dialect: "mysql",
    logging: false
  }
);

module.exports = sequelize;
