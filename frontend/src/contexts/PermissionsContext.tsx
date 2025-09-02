import React, { createContext, useContext } from 'react';
import { useAuth } from './AuthContext';

interface Permissions {
  [key: string]: {
    [key: string]: string[];
  };
}

const permissions: Permissions = {
  admin: {
    companies: ['create', 'read', 'update', 'delete'],
    licenses: ['create', 'read', 'update', 'delete'],
    users: ['create', 'read', 'update', 'delete'],
    dashboard: ['read']
  },
  gestor: {
    companies: ['create', 'read', 'update'],
    licenses: ['create', 'read', 'update'],
    users: ['read'],
    dashboard: ['read']
  },
  usuario: {
    companies: ['read'],
    licenses: ['read'],
    users: [],
    dashboard: ['read']
  }
};

interface PermissionsContextType {
  hasPermission: (resource: string, action: string) => boolean;
  getUserPermissions: () => any;
}

const PermissionsContext = createContext<PermissionsContextType | undefined>(undefined);

export const PermissionsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();

  const hasPermission = (resource: string, action: string): boolean => {
    if (!user) return false;
    
    const userPermissions = permissions[user.perfil];
    if (!userPermissions || !userPermissions[resource]) return false;
    
    return userPermissions[resource].includes(action);
  };

  const getUserPermissions = () => {
    if (!user) return {};
    return permissions[user.perfil] || {};
  };

  return (
    <PermissionsContext.Provider value={{ hasPermission, getUserPermissions }}>
      {children}
    </PermissionsContext.Provider>
  );
};

export const usePermissions = () => {
  const context = useContext(PermissionsContext);
  if (!context) {
    throw new Error('usePermissions deve ser usado dentro de PermissionsProvider');
  }
  return context;
};