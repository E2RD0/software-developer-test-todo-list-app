import { Router } from 'express';
import {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
} from '../controllers/taskController';
import { authenticateToken } from '../middleware/auth';
import {
  validateCreateTask,
  validateUpdateTask,
  validateTaskUuid,
  validateTaskQuery,
} from '../middleware/validation';

const router = Router();

router.use(authenticateToken);

router.get('/', validateTaskQuery, getTasks);

router.get('/:uuid', validateTaskUuid, getTask);

router.post('/', validateCreateTask, createTask);

router.put('/:uuid', validateTaskUuid, validateUpdateTask, updateTask);

router.delete('/:uuid', validateTaskUuid, deleteTask);

export default router; 