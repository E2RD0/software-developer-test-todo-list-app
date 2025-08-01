import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { IUser } from '../types';
import constants from '../config/constants';

export const hashPassword = async (password: string): Promise<string> => {
  const saltRounds = 12;
  return bcrypt.hash(password, saltRounds);
};

export const comparePassword = async (
  password: string,
  hashedPassword: string
): Promise<boolean> => {
  return bcrypt.compare(password, hashedPassword);
};

export const generateToken = (user: Pick<IUser, 'id' | 'uuid' | 'email'>): string => {
  const secret = constants.JWT_SECRET
  if (!secret) {
    throw new Error('JWT_SECRET is not configured');
  }

  const payload = {
    id: user.id,
    uuid: user.uuid,
    email: user.email,
  };

  return jwt.sign(payload, secret, {
    expiresIn: '24h',
  });
};

export const verifyToken = (token: string): any => {
  const secret = constants.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is not configured');
  }

  return jwt.verify(token, secret);
}; 