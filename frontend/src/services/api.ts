import axios, { AxiosInstance, AxiosResponse } from 'axios';
import {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  TasksListResponse,
  TaskResponse,
  CreateTaskRequest,
  UpdateTaskRequest,
  TaskFilters,
} from '../types';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: import.meta.env.VITE_API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.api.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          if (window.location.pathname !== '/login') {
            window.location.href = '/login'; 
          }
        }
        return Promise.reject(error);
      }
    );
  }

  async register(data: RegisterRequest): Promise<AuthResponse> {
    const response: AxiosResponse<AuthResponse> = await this.api.post('/auth/register', data);
    return response.data;
  }

  async login(data: LoginRequest): Promise<AuthResponse> {
    const response: AxiosResponse<AuthResponse> = await this.api.post('/auth/login', data);
    return response.data;
  }

  async getTasks(filters: TaskFilters = {}): Promise<TasksListResponse> {
    const params = new URLSearchParams();
    
    if (filters.status) params.append('status', filters.status);
    if (filters.page) params.append('page', filters.page.toString());
    if (filters.limit) params.append('limit', filters.limit.toString());

    const response: AxiosResponse<TasksListResponse> = await this.api.get(
      `/tasks?${params.toString()}`
    );
    return response.data;
  }

  async getTask(uuid: string): Promise<TaskResponse> {
    const response: AxiosResponse<TaskResponse> = await this.api.get(`/tasks/${uuid}`);
    return response.data;
  }

  async createTask(data: CreateTaskRequest): Promise<TaskResponse> {
    const response: AxiosResponse<TaskResponse> = await this.api.post('/tasks', data);
    return response.data;
  }

  async updateTask(uuid: string, data: UpdateTaskRequest): Promise<TaskResponse> {
    const response: AxiosResponse<TaskResponse> = await this.api.put(`/tasks/${uuid}`, data);
    return response.data;
  }

  async deleteTask(uuid: string): Promise<void> {
    await this.api.delete(`/tasks/${uuid}`);
  }
}

export const apiService = new ApiService();
