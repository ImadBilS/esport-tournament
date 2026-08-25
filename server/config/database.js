const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("esport_tournament", "root", "", {
  host: "localhost",
  dialect: "mysql",
});

module.exports = sequelize;
