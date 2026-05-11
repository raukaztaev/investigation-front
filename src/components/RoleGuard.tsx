import type { ReactNode } from 'react';
import { getAuth } from '../api/authStorage';
import type { UserRole } from '../types/auth';

interface Props {
  allowedRoles: UserRole[];
  children: ReactNode;
}

export default function RoleGuard({ allowedRoles, children }: Props) {
  const { role } = getAuth();
  if (!role || !allowedRoles.includes(role)) {
    return null;
  }
  return <>{children}</>;
}
