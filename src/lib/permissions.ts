import { type Role, type Permission } from '@/types';

const rolePermissions: Record<Role, Permission[]> = {
  guest: ['post:view'],
  member: ['post:view', 'post:create', 'post:resolve'],
  admin: ['post:view', 'post:moderate'],
};

export function can(role: Role, permission: Permission): boolean {
  return rolePermissions[role]?.includes(permission) ?? false;
}
