import { ETaskStatus } from './TaskStatus';

export interface CreateTaskRequest {
  title: string;
  description?: string;
  due_date?: string;
  order?: number;
};

export interface UpdateTaskRequest {
  title?: string;
  description?: string;
  due_date?: string;
  status?: ETaskStatus;
};
