import { Request } from 'express';

export interface LoginRequest {
  email: string;
  password: string;
};

export interface RegisterRequest {
  email: string;
  password: string;
};

export interface AuthRequest extends Request {
  user?: {
    id: number;
    uuid: string;
    email: string;
  };
};
