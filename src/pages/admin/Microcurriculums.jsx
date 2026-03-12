/**
 * Gestión de Microcurrículos
 * Visualiza unidades, semanas y temas
 */
import { useState } from 'react';
import { DashboardLayout, Card, Button } from '../../components';
import { mockMicrocurriculums } from '../../data';

export const Microcurriculums = () => {
  const [expandedMicro, setExpandedMicro] = useState(null);
  const [expandedUnit, setExpandedUnit] = useState(null);
  const [expandedWeek, setExpandedWeek] = useState(null);

  const toggleMicroExpand = (id) => {
    setExpandedMicro(expandedMicro === id ? null : id);
    setExpandedUnit(null);
    setExpandedWeek(null);
  };

  const toggleUnitExpand = (id) => {
    setExpandedUnit(expandedUnit === id ? null : id);
    setExpandedWeek(null);
  };

  const toggleWeekExpand = (id) => {
    setExpandedWeek(expandedWeek === id ? null : id);
  };

  return (
    <DashboardLayout userType="admin">
      <div className="space-y-6">
        {/* Encabezado */}
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Gestión de Microcurrículos</h1>
          <p className="text-gray-600">Visualiza la estructura de contenidos académicos</p>
        </div>

        {/* Lista de microcurrículos */}
        <div className="space-y-4">
          {mockMicrocurriculums.map((micro) => (
            <div key={micro.id}>
              {/* Card del Microcurrículo */}
              <Card
                clickable
                onClick={() => toggleMicroExpand(micro.id)}
                className="cursor-pointer hover:border-green-400"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-gray-800 mb-1">
                      {micro.name}
                    </h2>
                    <p className="text-sm text-gray-600 mb-2">
                      Docente: <span className="font-semibold">{micro.teacher}</span>
                    </p>
                    <p className="text-sm text-gray-500">
                      {micro.description}
                    </p>
                  </div>
                  <span className="text-2xl">
                    {expandedMicro === micro.id ? '▼' : '▶'}
                  </span>
                </div>
              </Card>

              {/* Contenido expandido - Unidades */}
              {expandedMicro === micro.id && (
                <div className="ml-4 mt-4 space-y-3 pb-4">
                  {micro.units.map((unit) => (
                    <div key={unit.id}>
                      {/* Card de Unidad */}
                      <Card
                        clickable
                        onClick={() => toggleUnitExpand(unit.id)}
                        className="bg-green-50 border-green-200 cursor-pointer"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-lg font-bold text-green-800">
                              📖 {unit.name}
                            </h3>
                          </div>
                          <span className="text-lg">
                            {expandedUnit === unit.id ? '▼' : '▶'}
                          </span>
                        </div>
                      </Card>

                      {/* Contenido expandido - Semanas */}
                      {expandedUnit === unit.id && (
                        <div className="ml-4 mt-3 space-y-3">
                          {unit.weeks.map((week) => (
                            <div key={week.id}>
                              {/* Card de Semana */}
                              <Card
                                clickable
                                onClick={() => toggleWeekExpand(week.id)}
                                className="bg-blue-50 border-blue-200 cursor-pointer"
                              >
                                <div className="flex items-center justify-between">
                                  <div>
                                    <h4 className="text-base font-bold text-blue-800">
                                      📅 Semana {week.week}
                                    </h4>
                                  </div>
                                  <span className="text-lg">
                                    {expandedWeek === week.id ? '▼' : '▶'}
                                  </span>
                                </div>
                              </Card>

                              {/* Contenido expandido - Temas */}
                              {expandedWeek === week.id && (
                                <div className="ml-4 mt-2">
                                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                                    <h5 className="font-bold text-gray-700 mb-3">
                                      📝 Temas:
                                    </h5>
                                    <ul className="space-y-2">
                                      {week.topics.map((topic) => (
                                        <li
                                          key={topic.id}
                                          className="flex items-center gap-2 text-gray-700 text-sm"
                                        >
                                          <span className="text-green-500">✓</span>
                                          {topic.name}
                                        </li>
                                      ))}
                                    </ul>

                                    {/* Botón para generar evaluación */}
                                    <Button
                                      variant="primary"
                                      size="sm"
                                      className="mt-4 w-full"
                                    >
                                      🤖 Generar Evaluación de esta Semana
                                    </Button>
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Microcurriculums;
