import { ETaskStatus } from './TaskStatus';

export interface ITask {
  id: number;
  uuid: string;
  title: string;
  description?: string;
  due_date?: Date;
  status: ETaskStatus;
  created_at: Date;
  updated_at: Date;
};