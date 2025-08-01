import constants from '../constants';

const config = {
  development: {
    username: constants.DB_USER,
    password: constants.DB_PASS,
    database: constants.DB_NAME,
    host: constants.DB_HOST,
    port: constants.DB_PORT,
    dialect: "postgres",
  },
  production: {
    username: constants.DB_USER,
    password: constants.DB_PASS,
    database: constants.DB_NAME,
    host: constants.DB_HOST,
    port: constants.DB_PORT,
    dialect: "postgres",
  },
}

module.exports = config;