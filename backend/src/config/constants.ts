import dotenv from 'dotenv';

dotenv.config();

export default {
  PORT: process.env['PORT'] || 3000,
  JWT_SECRET: process.env['JWT_SECRET'] || 'your-secret-key',

  DB_HOST: process.env['DB_HOST'] || 'localhost',
  DB_PORT: parseInt(process.env['DB_PORT'] || '5432', 10),
  DB_NAME: process.env['DB_NAME'] || 'todolist',
  DB_USER: process.env['DB_USER'] || 'postgres',
  DB_PASS: process.env['DB_PASS'] || 'password',
};
