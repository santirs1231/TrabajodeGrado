/**
 * Componente Navbar
 * Barra de navegación superior con menú móvil
 */
import { useState } from 'react';
import { Link } from 'react-router-dom';

export const Navbar = ({ userType = 'admin' }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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

  return (
    <nav className="md:hidden bg-green-700 text-white shadow-lg sticky top-0 z-40">
      <div className="flex items-center justify-between px-4 py-3">
        <div>
          <h1 className="text-lg font-bold">EduIA</h1>
        </div>
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="p-2 hover:bg-green-600 rounded transition-colors"
        >
          ☰
        </button>
      </div>

      {/* Menú móvil */}
      {isMenuOpen && (
        <div className="bg-green-600 border-t border-green-500">
          {menus.map((menu, idx) => (
            <Link
              key={idx}
              to={menu.path}
              className="flex items-center gap-3 px-4 py-3 border-b border-green-500 hover:bg-green-500 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="text-lg">{menu.icon}</span>
              <span className="font-medium">{menu.label}</span>
            </Link>
          ))}
          <Link
            to="/logout"
            className="flex items-center gap-3 px-4 py-3 text-red-200 hover:bg-red-700 transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            <span className="text-lg">🚪</span>
            <span className="font-medium">Cerrar sesión</span>
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
