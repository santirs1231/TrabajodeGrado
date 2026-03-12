/**
 * Dashboard del Administrador
 * Página principal con estadísticas y accesos rápidos
 */
import { DashboardLayout, StatCard, Card, Button } from '../../components';
import { mockTeachers, mockMicrocurriculums } from '../../data';
import { useNavigate } from 'react-router-dom';

export const AdminDashboard = () => {
  const navigate = useNavigate();

  // Calcular estadísticas
  const totalTeachers = mockTeachers.length;
  const activeTeachers = mockTeachers.filter(t => t.status === 'active').length;
  const totalMicrocurriculums = mockMicrocurriculums.length;
  const totalSubjects = [...new Set(mockTeachers.map(t => t.subject))].length;

  // Contar temas totales
  let totalTopics = 0;
  mockMicrocurriculums.forEach(micro => {
    micro.units.forEach(unit => {
      unit.weeks.forEach(week => {
        totalTopics += week.topics.length;
      });
    });
  });

  return (
    <DashboardLayout userType="admin">
      <div className="space-y-8">
        {/* Encabezado */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Bienvenido, Administrador</h1>
          <p className="text-gray-600">Administra la plataforma de evaluaciones automáticas</p>
        </div>

        {/* Tarjetas de estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Docentes Activos"
            value={activeTeachers}
            icon="👨‍🏫"
            color="green"
          />
          <StatCard
            title="Total de Docentes"
            value={totalTeachers}
            icon="👥"
            color="blue"
          />
          <StatCard
            title="Microcurrículos"
            value={totalMicrocurriculums}
            icon="📚"
            color="purple"
          />
          <StatCard
            title="Temas Totales"
            value={totalTopics}
            icon="📝"
            color="orange"
          />
        </div>

        {/* Accesos rápidos */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Accesos Rápidos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card clickable onClick={() => navigate('/admin/teachers')} className="hover:border-green-500">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Gestión de Docentes</h3>
                  <p className="text-gray-600 text-sm">Administra docentes y sus asignaciones</p>
                </div>
                <span className="text-4xl">👨‍🏫</span>
              </div>
              <Button variant="outline" size="sm" className="mt-4">
                Ir a gestión
              </Button>
            </Card>

            <Card clickable onClick={() => navigate('/admin/microcurriculums')} className="hover:border-green-500">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Microcurrículos</h3>
                  <p className="text-gray-600 text-sm">Visualiza y edita los contenidos académicos</p>
                </div>
                <span className="text-4xl">📚</span>
              </div>
              <Button variant="outline" size="sm" className="mt-4">
                Ver microcurrículos
              </Button>
            </Card>
          </div>
        </div>

        {/* Últimos docentes agregados */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Docentes Recientes</h2>
          <Card>
            <div className="space-y-3">
              {mockTeachers.slice(0, 5).map((teacher) => (
                <div key={teacher.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded transition-colors">
                  <div>
                    <p className="font-semibold text-gray-800">{teacher.name}</p>
                    <p className="text-sm text-gray-500">{teacher.subject}</p>
                  </div>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                    teacher.status === 'active'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {teacher.status === 'active' ? 'Activo' : 'Inactivo'}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
