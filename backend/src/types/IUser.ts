export interface IUser {
  id: number;
  uuid: string;
  email: string;
  password_hash: string;
  created_at: Date;
  updated_at: Date;
};

export interface IUserCreate {
  email: string;
  password_hash: string;
};