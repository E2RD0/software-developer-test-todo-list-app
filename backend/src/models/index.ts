import User from './user-model';
import Task from './task-model';
import UserTask from './user-task-model';

const setupAssociations = (): void => {

  User.belongsToMany(Task, {
    through: UserTask,
    foreignKey: 'user_id',
    otherKey: 'task_id',
    as: 'tasks',
  });

  Task.belongsToMany(User, {
    through: UserTask,
    foreignKey: 'task_id',
    otherKey: 'user_id',
    as: 'users',
  });

  UserTask.belongsTo(User, {
    foreignKey: 'user_id',
    as: 'user',
  });

  UserTask.belongsTo(Task, {
    foreignKey: 'task_id',
    as: 'task',
  });

  Task.hasMany(UserTask, {
    foreignKey: 'task_id',
    as: 'userTasks',
  });
};

export const initModels = (): void => {
  console.log('Initializing models...');
  setupAssociations();
};
