import { Response } from 'express';
import { AuthRequest } from '../../types/auth-requests';
import { CreateTaskRequest, UpdateTaskRequest } from '../../types/task-requests';
import { ApiResponse, PaginationParams } from '../../types/api-types';
import Task from '../../models/task-model';
import UserTask from '../../models/user-task-model';

export const getTasks = async (
  req: AuthRequest,
  res: Response<ApiResponse>
): Promise<void> => {
  try {
    const userId = req.user!.id;
    const { status, page = 1, limit = 10 } = req.query as PaginationParams;

    const whereClause: any = {};
    if (status) {
      whereClause.status = status;
    }

    const offset = (page - 1) * limit;

    const { count, rows: tasks } = await Task.findAndCountAll({
      where: whereClause,
      include: [
        {
          model: UserTask,
          as: 'userTasks',
          where: { user_id: userId },
          attributes: [],
        },
      ],
      order: [['created_at', 'DESC']],
      limit: parseInt(limit.toString()),
      offset,
    });

    res.status(200).json({
      success: true,
      message: 'Tasks retrieved successfully',
      data: {
        tasks,
        pagination: {
          page: parseInt(page.toString()),
          limit: parseInt(limit.toString()),
          total: count,
          totalPages: Math.ceil(count / limit),
        },
      },
    });
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error while retrieving tasks',
      error: 'INTERNAL_ERROR'
    });
  }
};

export const getTask = async (
  req: AuthRequest,
  res: Response<ApiResponse>
): Promise<void> => {
  try {
    const userId = req.user!.id;
    const { uuid } = req.params;

    const task = await Task.findOne({
      where: { uuid },
      include: [
        {
          model: UserTask,
          as: 'userTasks',
          where: { user_id: userId },
          attributes: [],
        },
      ],
    });

    if (!task) {
      res.status(404).json({
        success: false,
        message: 'Task not found',
        error: 'TASK_NOT_FOUND'
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Task retrieved successfully',
      data: { task },
    });
  } catch (error) {
    console.error('Get task error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error while retrieving task',
      error: 'INTERNAL_ERROR'
    });
  }
};

export const createTask = async (
  req: AuthRequest,
  res: Response<ApiResponse>
): Promise<void> => {
  try {
    const userId = req.user!.id;
    const { title, description, due_date } = req.body as CreateTaskRequest;

    const task = await Task.create({
      title,
      description,
      due_date: due_date ? new Date(due_date) : new Date(),
    } as any);

    await UserTask.create({
      user_id: userId,
      task_id: task.id,
    } as any);

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: { task },
    });
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error while creating task',
      error: 'INTERNAL_ERROR'
    });
  }
};

export const updateTask = async (
  req: AuthRequest,
  res: Response<ApiResponse>
): Promise<void> => {
  try {
    const userId = req.user!.id;
    const { uuid } = req.params;
    const updateData = req.body as UpdateTaskRequest;

    const task = await Task.findOne({
      where: { uuid },
      include: [
        {
          model: UserTask,
          as: 'userTasks',
          where: { user_id: userId },
          attributes: [],
        },
      ],
    });

    if (!task) {
      res.status(404).json({
        success: false,
        message: 'Task not found',
        error: 'TASK_NOT_FOUND'
      });
      return;
    }

    const updateFields: any = {};
    if (updateData.title !== undefined) updateFields.title = updateData.title;
    if (updateData.description !== undefined) updateFields.description = updateData.description;
    if (updateData.due_date !== undefined) {
      updateFields.due_date = updateData.due_date ? new Date(updateData.due_date) : null;
    }
    if (updateData.status !== undefined) updateFields.status = updateData.status;

    await task.update(updateFields);

    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      data: { task },
    });
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error while updating task',
      error: 'INTERNAL_ERROR'
    });
  }
};

export const deleteTask = async (
  req: AuthRequest,
  res: Response<ApiResponse>
): Promise<void> => {
  try {
    const userId = req.user!.id;
    const { uuid } = req.params;

    const task = await Task.findOne({
      where: { uuid },
      include: [
        {
          model: UserTask,
          as: 'userTasks',
          where: { user_id: userId },
          attributes: [],
        },
      ],
    });

    if (!task) {
      res.status(404).json({
        success: false,
        message: 'Task not found',
        error: 'TASK_NOT_FOUND'
      });
      return;
    }

    await task.destroy();

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
    });
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error while deleting task',
      error: 'INTERNAL_ERROR'
    });
  }
}; 