import { type Role } from '@/types';

export interface AppUser {
  email: string;
  password: string;
  name: string;
  role: Role;
}

export const users: AppUser[] = [
  { email: 'sv01@school.edu', password: '123456', name: 'Sinh viên 01', role: 'member' },
  { email: 'sv02@school.edu', password: '123456', name: 'Sinh viên 02', role: 'member' },
  { email: 'admin@school.edu', password: 'admin123', name: 'Quản trị viên', role: 'admin' },
];
