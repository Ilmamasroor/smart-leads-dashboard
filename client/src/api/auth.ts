import api from './axios';
import { AuthResponse } from '../types';

export const registerUser = async (
  name: string,
  email: string,
  password: string,
  role: 'admin' | 'sales'
): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>('/auth/register', {
    name,
    email,
    password,
    role,
  });
  return response.data;
};

export const loginUser = async (
  email: string,
  password: string
): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>('/auth/login', {
    email,
    password,
  });
  return response.data;
};