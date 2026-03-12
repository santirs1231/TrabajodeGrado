/**
 * Componente DashboardLayout
 * Layout principal para el dashboard del admin
 */
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';

export const DashboardLayout = ({ children, userType = 'admin' }) => {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar - visible solo en desktop */}
      <Sidebar userType={userType} />

      {/* Contenido principal */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar - visible solo en mobile */}
        <Navbar userType={userType} />

        {/* Área de contenido */}
        <main className="flex-1 overflow-auto">
          <div className="p-4 md:p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
