export interface User {
  id: number;
  uuid: string;
  email: string;
  created_at: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
}

export type TaskStatus = 'pending' | 'in_progress' | 'completed';

export interface Task {
  uuid: string;
  title: string;
  description?: string;
  due_date?: string;
  status: TaskStatus;
  created_at: string;
  updated_at: string;
}

export interface CreateTaskRequest {
  title: string;
  description?: string;
  due_date?: string;
}

export interface UpdateTaskRequest {
  title?: string;
  description?: string;
  due_date?: string;
  status?: TaskStatus;
}

export interface TaskResponse {
  success: boolean;
  message: string;
  data: {
    task: Task;
  };
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface TasksListResponse {
  success: boolean;
  message: string;
  data: {
    tasks: Task[];
    pagination: Pagination;
  };
}

export interface ErrorResponse {
  success: boolean;
  message: string;
  error: string;
  details?: Array<{
    field?: string;
    message?: string;
  }>;
}

export interface TaskFilters {
  status?: TaskStatus;
  page?: number;
  limit?: number;
}

export type SortField = 'created_at' | 'due_date';
export type SortOrder = 'asc' | 'desc';
