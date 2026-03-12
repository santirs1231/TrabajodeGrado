/**
 * Dashboard del Docente (vista futura)
 * Página principal para docentes
 */
import { DashboardLayout, Card, Button } from '../../components';

export const TeacherDashboard = () => {
  return (
    <DashboardLayout userType="teacher">
      <div className="space-y-8">
        {/* Encabezado */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Bienvenido, Docente</h1>
          <p className="text-gray-600">Genera evaluaciones automáticas con inteligencia artificial</p>
        </div>

        {/* Acceso rápido */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card clickable className="hover:border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Crear Nueva Evaluación
                </h3>
                <p className="text-gray-600 text-sm">
                  Genera una evaluación tipo Saber Pro basada en temas específicos
                </p>
              </div>
              <span className="text-4xl">🤖</span>
            </div>
            <Button variant="primary" size="sm" className="mt-4 w-full">
              Comenzar Ahora
            </Button>
          </Card>

          <Card clickable className="hover:border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Mis Evaluaciones
                </h3>
                <p className="text-gray-600 text-sm">
                  Ver, descargar y editar tus evaluaciones anteriores
                </p>
              </div>
              <span className="text-4xl">📋</span>
            </div>
            <Button variant="outline" size="sm" className="mt-4 w-full">
              Ver Evaluaciones
            </Button>
          </Card>
        </div>

        {/* Información de ayuda */}
        <Card className="bg-blue-50 border-blue-200">
          <h2 className="text-lg font-bold text-blue-900 mb-3">💡 ¿Cómo usar este sistema?</h2>
          <ol className="space-y-2 text-blue-800 text-sm">
            <li><strong>1. Selecciona tu materia</strong> - Elige qué asignatura deseas evaluar</li>
            <li><strong>2. Elige la unidad y semana</strong> - Define el rango de contenidos</li>
            <li><strong>3. Personaliza los temas</strong> - Selecciona temas específicos (opcional)</li>
            <li><strong>4. Genera con IA</strong> - Deja que la IA cree una evaluación personalizada</li>
            <li><strong>5. Descarga el archivo</strong> - Obtén tu evaluación en varios formatos</li>
          </ol>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default TeacherDashboard;
