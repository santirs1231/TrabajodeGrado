/**
 * Página para generar evaluaciones (vista futura para docentes)
 */
import { useState } from 'react';
import { DashboardLayout, Card, Button, Badge } from '../../components';
import { mockMicrocurriculums } from '../../data';

export const GenerateExam = () => {
  const [selectedMicro, setSelectedMicro] = useState(null);
  const [selectedUnit, setSelectedUnit] = useState(null);
  const [selectedWeek, setSelectedWeek] = useState(null);
  const [selectedTopics, setSelectedTopics] = useState([]);
  const [generatedExam, setGeneratedExam] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Obtener unidades del microcurrículo seleccionado
  const getUnitsForMicro = (microId) => {
    const micro = mockMicrocurriculums.find(m => m.id === microId);
    return micro ? micro.units : [];
  };

  // Obtener semanas de la unidad seleccionada
  const getWeeksForUnit = (microId, unitId) => {
    const micro = mockMicrocurriculums.find(m => m.id === microId);
    if (!micro) return [];
    const unit = micro.units.find(u => u.id === unitId);
    return unit ? unit.weeks : [];
  };

  // Obtener temas de la semana seleccionada
  const getTopicsForWeek = (microId, unitId, weekId) => {
    const micro = mockMicrocurriculums.find(m => m.id === microId);
    if (!micro) return [];
    const unit = micro.units.find(u => u.id === unitId);
    if (!unit) return [];
    const week = unit.weeks.find(w => w.id === weekId);
    return week ? week.topics : [];
  };

  // Manejar cambio de microcurrículo
  const handleMicroChange = (microId) => {
    setSelectedMicro(microId);
    setSelectedUnit(null);
    setSelectedWeek(null);
    setSelectedTopics([]);
    setGeneratedExam(null);
  };

  // Manejar cambio de unidad
  const handleUnitChange = (unitId) => {
    setSelectedUnit(unitId);
    setSelectedWeek(null);
    setSelectedTopics([]);
    setGeneratedExam(null);
  };

  // Manejar cambio de semana
  const handleWeekChange = (weekId) => {
    setSelectedWeek(weekId);
    setGeneratedExam(null);
  };

  // Manejar selección de temas
  const handleTopicToggle = (topicId) => {
    setSelectedTopics(prev =>
      prev.includes(topicId)
        ? prev.filter(id => id !== topicId)
        : [...prev, topicId]
    );
  };

  // Simular generación de evaluación
  const handleGenerateExam = () => {
    if (!selectedMicro || !selectedUnit || !selectedWeek) {
      alert('Por favor selecciona microcurrículo, unidad y semana');
      return;
    }

    setIsGenerating(true);
    setTimeout(() => {
      // Simulación de generación
      const topics = getTopicsForWeek(selectedMicro, selectedUnit, selectedWeek);
      const selectedTopicNames = topics
        .filter(t => selectedTopics.includes(t.id) || selectedTopics.length === 0)
        .map(t => t.name);

      setGeneratedExam({
        id: Date.now(),
        title: `Evaluación Saber Pro - Temas Selectos`,
        subjects: selectedTopicNames,
        questionCount: 20,
        difficulty: 'Intermedio',
        type: 'Saber Pro',
        questions: [
          {
            id: 1,
            text: '¿Cuál es la definición correcta del concepto principal?',
            type: 'multiple_choice',
            options: ['Opción A', 'Opción B', 'Opción C', 'Opción D'],
            correct: 1,
          },
          {
            id: 2,
            text: '¿Cuál es la aplicación práctica que mejor demuestra el concepto?',
            type: 'multiple_choice',
            options: ['Aplicación A', 'Aplicación B', 'Aplicación C', 'Aplicación D'],
            correct: 2,
          },
          {
            id: 3,
            text: 'Ordena los pasos en el proceso siguiente:',
            type: 'ordering',
            items: ['Paso 1', 'Paso 2', 'Paso 3', 'Paso 4'],
          },
          {
            id: 4,
            text: 'Relaciona cada concepto con su definición',
            type: 'matching',
            pairs: [
              { left: 'Concepto A', right: 'Definición A' },
              { left: 'Concepto B', right: 'Definición B' },
            ],
          },
        ],
      });
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <DashboardLayout userType="teacher">
      <div className="space-y-6">
        {/* Encabezado */}
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Generar Evaluación con IA</h1>
          <p className="text-gray-600">Selecciona contenidos para generar una evaluación automática</p>
        </div>

        {/* Panel de selección */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Seleccionar Microcurrículo */}
          <Card>
            <h3 className="text-lg font-bold text-gray-800 mb-4">1. Materia</h3>
            <div className="space-y-2">
              {mockMicrocurriculums.map(micro => (
                <button
                  key={micro.id}
                  onClick={() => handleMicroChange(micro.id)}
                  className={`w-full p-3 rounded-lg border-2 transition-all text-left ${
                    selectedMicro === micro.id
                      ? 'border-green-600 bg-green-50'
                      : 'border-gray-200 hover:border-green-300'
                  }`}
                >
                  <p className="font-semibold text-gray-800">{micro.name}</p>
                  <p className="text-xs text-gray-500">{micro.teacher}</p>
                </button>
              ))}
            </div>
          </Card>

          {/* Seleccionar Unidad */}
          <Card>
            <h3 className="text-lg font-bold text-gray-800 mb-4">2. Unidad</h3>
            {selectedMicro ? (
              <div className="space-y-2">
                {getUnitsForMicro(selectedMicro).map(unit => (
                  <button
                    key={unit.id}
                    onClick={() => handleUnitChange(unit.id)}
                    className={`w-full p-3 rounded-lg border-2 transition-all text-left ${
                      selectedUnit === unit.id
                        ? 'border-green-600 bg-green-50'
                        : 'border-gray-200 hover:border-green-300'
                    }`}
                  >
                    <p className="font-semibold text-gray-800">{unit.name}</p>
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm">Selecciona una materia primero</p>
            )}
          </Card>

          {/* Seleccionar Semana */}
          <Card>
            <h3 className="text-lg font-bold text-gray-800 mb-4">3. Semana</h3>
            {selectedUnit ? (
              <div className="space-y-2">
                {getWeeksForUnit(selectedMicro, selectedUnit).map(week => (
                  <button
                    key={week.id}
                    onClick={() => handleWeekChange(week.id)}
                    className={`w-full p-3 rounded-lg border-2 transition-all text-left ${
                      selectedWeek === week.id
                        ? 'border-green-600 bg-green-50'
                        : 'border-gray-200 hover:border-green-300'
                    }`}
                  >
                    <p className="font-semibold text-gray-800">Semana {week.week}</p>
                    <p className="text-xs text-gray-500">{week.topics.length} temas</p>
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm">Selecciona una unidad primero</p>
            )}
          </Card>
        </div>

        {/* Seleccionar Temas (opcional) */}
        {selectedWeek && (
          <Card>
            <h3 className="text-lg font-bold text-gray-800 mb-4">Temas (opcional - elige específicos o genera con todos)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {getTopicsForWeek(selectedMicro, selectedUnit, selectedWeek).map(topic => (
                <label key={topic.id} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedTopics.includes(topic.id)}
                    onChange={() => handleTopicToggle(topic.id)}
                    className="w-4 h-4 text-green-600"
                  />
                  <span className="text-gray-800">{topic.name}</span>
                </label>
              ))}
            </div>
          </Card>
        )}

        {/* Botón generar */}
        <div className="flex gap-4">
          <Button
            variant="primary"
            size="lg"
            onClick={handleGenerateExam}
            disabled={isGenerating || !selectedWeek}
            className="flex-1"
          >
            {isGenerating ? '🔄 Generando evaluación...' : '🤖 Generar Evaluación con IA'}
          </Button>
        </div>

        {/* Evaluación generada */}
        {generatedExam && (
          <Card className="border-green-200 bg-green-50">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">{generatedExam.title}</h2>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="primary">{generatedExam.questionCount} Preguntas</Badge>
                <Badge variant="info">{generatedExam.difficulty}</Badge>
                <Badge variant="success">{generatedExam.type}</Badge>
              </div>

              <div className="mb-4">
                <h3 className="font-semibold text-gray-800 mb-2">Temas incluidos:</h3>
                <div className="flex flex-wrap gap-2">
                  {generatedExam.subjects.map((subject, idx) => (
                    <span key={idx} className="bg-white border border-green-300 px-3 py-1 rounded-lg text-sm text-gray-700">
                      {subject}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Vista previa de preguntas */}
            <div className="space-y-4 mb-6">
              <h3 className="font-bold text-gray-800">Vista Previa de Preguntas:</h3>
              {generatedExam.questions.map((question, idx) => (
                <div key={question.id} className="bg-white p-4 rounded-lg border border-gray-200">
                  <p className="font-semibold text-gray-800 mb-2">
                    {idx + 1}. {question.text}
                  </p>
                  <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded font-semibold">
                    {question.type === 'multiple_choice' ? 'Opción múltiple' : 'Tipo: ' + question.type}
                  </span>
                </div>
              ))}
            </div>

            {/* Opciones de descarga */}
            <div>
              <h3 className="font-bold text-gray-800 mb-3">Descargar en formato:</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                <Button variant="secondary" size="sm">
                  📄 Aiken
                </Button>
                <Button variant="secondary" size="sm">
                  📝 Word
                </Button>
                <Button variant="secondary" size="sm">
                  🎁 GIFT
                </Button>
                <Button variant="secondary" size="sm">
                  🧪 Moodle XML
                </Button>
                <Button variant="secondary" size="sm">
                  🔤 Cloze
                </Button>
              </div>
            </div>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
};

export default GenerateExam;
