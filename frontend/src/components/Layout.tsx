import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { usePermissions } from '../contexts/PermissionsContext';
import { Link, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user, logout } = useAuth();
  const { hasPermission } = usePermissions();
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', path: '/', icon: '📊', resource: 'dashboard', action: 'read' },
    { name: 'Clientes', path: '/clientes', icon: '🏢', resource: 'companies', action: 'read' },
    { name: 'Projetos', path: '/projetos', icon: '📋', resource: 'licenses', action: 'read' },
    { name: 'Licenças', path: '/licencas', icon: '📄', resource: 'licenses', action: 'read' },
    { name: 'Compliance', path: '/compliance', icon: '✅', resource: 'licenses', action: 'read' },
    { name: 'Documentos', path: '/documentos', icon: '📁', resource: 'licenses', action: 'read' },
    { name: 'Configurações', path: '/configuracoes', icon: '⚙️', resource: 'users', action: 'read' }
  ];

  const filteredMenuItems = menuItems.filter(item => 
    hasPermission(item.resource, item.action)
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Menu Lateral */}
      <div className="w-64 bg-white shadow-lg fixed h-full">
        {/* Logo/Header */}
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-xl font-bold text-gray-900">
            🌱 EcoLicense
          </h1>
          <p className="text-sm text-gray-600">Licenciamento Ambiental</p>
        </div>

        {/* Menu Items */}
        <nav className="mt-6">
          {filteredMenuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center px-6 py-3 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'bg-yellow-400 text-white border-r-4 border-yellow-600'
                    : 'text-gray-700 hover:bg-yellow-50 hover:text-yellow-700'
                }`}
              >
                <span className="mr-3 text-lg">{item.icon}</span>
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* User Info */}
        <div className="absolute bottom-0 w-full p-4 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900">{user?.nome}</p>
              <p className="text-xs text-gray-500 capitalize">{user?.perfil}</p>
            </div>
            <button
              onClick={logout}
              className="text-gray-400 hover:text-red-600 transition-colors"
              title="Sair"
            >
              🚪
            </button>
          </div>
        </div>
      </div>

      {/* Conteúdo Principal */}
      <div className="ml-64 flex-1">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-gray-900">
                {menuItems.find(item => item.path === location.pathname)?.name || 'Dashboard'}
              </h2>
              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-600">Olá, {user?.nome}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Conteúdo */}
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;