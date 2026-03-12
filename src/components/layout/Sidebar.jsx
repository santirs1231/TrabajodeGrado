/**
 * Componente Sidebar
 * Navegación lateral para el dashboard
 */
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export const Sidebar = ({ userType = 'admin' }) => {
  const [isOpen, setIsOpen] = useState(true);
  const location = useLocation();

  // Definir menús según tipo de usuario
  const adminMenus = [
    { label: 'Inicio', icon: '🏠', path: '/admin/dashboard' },
    { label: 'Docentes', icon: '👨‍🏫', path: '/admin/teachers' },
    { label: 'Microcurrículos', icon: '📚', path: '/admin/microcurriculums' },
    { label: 'Permisos', icon: '🔐', path: '/admin/permissions' },
  ];

  const teacherMenus = [
    { label: 'Inicio', icon: '🏠', path: '/teacher/dashboard' },
    { label: 'Generar Evaluación', icon: '✍️', path: '/teacher/generate-exam' },
    { label: 'Mis Evaluaciones', icon: '📋', path: '/teacher/my-exams' },
  ];

  const menus = userType === 'admin' ? adminMenus : teacherMenus;

  const isActive = (path) => location.pathname === path;

  return (
    <aside className={`${isOpen ? 'w-64' : 'w-20'} bg-green-700 text-white transition-all duration-300 hidden md:flex flex-col min-h-screen`}>
      {/* Header del Sidebar */}
      <div className="p-6 border-b border-green-600 flex items-center justify-between">
        {isOpen && (
          <div>
            <h1 className="text-xl font-bold">EduIA</h1>
            <p className="text-xs text-green-100">Plataforma Educativa</p>
          </div>
        )}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-1 hover:bg-green-600 rounded transition-colors"
        >
          {isOpen ? '←' : '→'}
        </button>
      </div>

      {/* Menú */}
      <nav className="flex-1 p-4 space-y-2">
        {menus.map((menu, idx) => (
          <Link
            key={idx}
            to={menu.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
              isActive(menu.path)
                ? 'bg-green-600 shadow-lg'
                : 'hover:bg-green-600'
            }`}
          >
            <span className="text-xl">{menu.icon}</span>
            {isOpen && <span className="font-medium text-sm">{menu.label}</span>}
          </Link>
        ))}
      </nav>

      {/* Footer del Sidebar */}
      <div className="p-4 border-t border-green-600 space-y-2">
        <Link
          to="/profile"
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-green-600 transition-all duration-200"
        >
          <span className="text-xl">👤</span>
          {isOpen && <span className="font-medium text-sm">Perfil</span>}
        </Link>
        <Link
          to="/logout"
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-600 transition-all duration-200"
        >
          <span className="text-xl">🚪</span>
          {isOpen && <span className="font-medium text-sm">Cerrar sesión</span>}
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;
