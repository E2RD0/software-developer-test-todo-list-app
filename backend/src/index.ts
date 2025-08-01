import express from 'express';
import cors from 'cors';
import constants from './config/constants';
import { createDatabase, testConnection } from './config/database/database';
import { initModels } from './models';
import appRouter from './api/routes/index';

const app = express();
const initMiddlewares = () => {
  app.use(cors());
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));
};

const initRoutes = () => {
  app.use('/', appRouter);
};

const init = async (): Promise<void> => {
  await createDatabase();
  const isConnected = await testConnection();
  if (!isConnected) process.exit(1);
  initModels();
  initMiddlewares();
  initRoutes();
  app.listen(constants.PORT, () => console.log(`Server is running on port ${constants.PORT}`));
};

init();

export default app;
