import { Sequelize } from 'sequelize';
import { Client } from 'pg';
import constants from '../constants';

export const sequelize = new Sequelize({
  dialect: 'postgres',
  host: constants.DB_HOST,
  port: constants.DB_PORT,
  database: constants.DB_NAME,
  username: constants.DB_USER,
  password: constants.DB_PASS,
  logging: false,
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  },
  define: {
    timestamps: true,
    underscored: true,
    freezeTableName: true
  }
});

export async function createDatabase(): Promise<void> {
  const client = new Client({
    host: constants.DB_HOST,
    port: constants.DB_PORT,
    user: constants.DB_USER,
    password: constants.DB_PASS,
    database: 'postgres'
  });
  await client.connect();
  const { rowCount } = await client.query(
    'SELECT 1 FROM pg_database WHERE datname = $1',
    [constants.DB_NAME]
  );
  if (rowCount === 0) {
    await client.query(`CREATE DATABASE "${constants.DB_NAME}"`);
  }
  await client.end();
}

export async function testConnection(): Promise<boolean> {
  try {
    await sequelize.authenticate();
    console.log('Database connection established successfully.');
    //await sequelize.sync();
    //console.log('Database models synchronized successfully.');
    return true;
  } catch {
    return false;
  }
}
