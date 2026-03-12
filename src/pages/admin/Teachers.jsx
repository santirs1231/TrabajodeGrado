/**
 * Gestión de Docentes
 * Tabla con docentes y opciones de editar/eliminar
 */
import { useState } from 'react';
import { DashboardLayout, Table, Button, Badge, Card, Input, Modal } from '../../components';
import { mockTeachers } from '../../data';

export const Teachers = () => {
  const [teachers, setTeachers] = useState(mockTeachers);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);

  // Filtrar docentes por búsqueda
  const filteredTeachers = teachers.filter(teacher =>
    teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    teacher.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    teacher.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Abrir modal para agregar docente
  const handleAddTeacher = () => {
    setSelectedTeacher({
      name: '',
      email: '',
      subject: '',
      status: 'active',
    });
    setIsEditMode(false);
    setShowModal(true);
  };

  // Abrir modal para editar docente
  const handleEditTeacher = (teacher) => {
    setSelectedTeacher({ ...teacher });
    setIsEditMode(true);
    setShowModal(true);
  };

  // Eliminar docente
  const handleDeleteTeacher = (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este docente?')) {
      setTeachers(teachers.filter(t => t.id !== id));
    }
  };

  // Guardar docente
  const handleSaveTeacher = () => {
    if (isEditMode) {
      setTeachers(teachers.map(t => t.id === selectedTeacher.id ? selectedTeacher : t));
    } else {
      setTeachers([...teachers, { ...selectedTeacher, id: Date.now() }]);
    }
    setShowModal(false);
  };

  // Preparar filas de la tabla
  const tableRows = filteredTeachers.map(teacher => [
    teacher.name,
    teacher.email,
    teacher.subject,
    <Badge key={`status-${teacher.id}`} variant={teacher.status === 'active' ? 'success' : 'secondary'}>
      {teacher.status === 'active' ? 'Activo' : 'Inactivo'}
    </Badge>,
  ]);

  return (
    <DashboardLayout userType="admin">
      <div className="space-y-6">
        {/* Encabezado */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Gestión de Docentes</h1>
            <p className="text-gray-600">Administra los docentes de la plataforma</p>
          </div>
          <Button variant="primary" onClick={handleAddTeacher}>
            ➕ Agregar Docente
          </Button>
        </div>

        {/* Búsqueda */}
        <Card>
          <Input
            label="Buscar docente"
            placeholder="Busca por nombre, email o materia..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </Card>

        {/* Tabla de docentes */}
        <Card>
          <div className="mb-4">
            <h2 className="text-lg font-bold text-gray-800">
              Docentes ({filteredTeachers.length})
            </h2>
          </div>
          <Table
            headers={['Nombre', 'Email', 'Materia', 'Estado']}
            rows={tableRows}
            actions={(idx) => (
              <>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => handleEditTeacher(filteredTeachers[idx])}
                >
                  ✏️ Editar
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleDeleteTeacher(filteredTeachers[idx].id)}
                >
                  🗑️ Eliminar
                </Button>
              </>
            )}
          />
        </Card>

        {/* Modal para agregar/editar docente */}
        <Modal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          title={isEditMode ? 'Editar Docente' : 'Agregar Nuevo Docente'}
          size="md"
          footer={
            <>
              <Button variant="secondary" onClick={() => setShowModal(false)}>
                Cancelar
              </Button>
              <Button variant="primary" onClick={handleSaveTeacher}>
                {isEditMode ? 'Guardar cambios' : 'Agregar docente'}
              </Button>
            </>
          }
        >
          <div className="space-y-4">
            <Input
              label="Nombre completo"
              placeholder="Ej: Juan Pérez"
              value={selectedTeacher?.name || ''}
              onChange={(e) => setSelectedTeacher({ ...selectedTeacher, name: e.target.value })}
            />
            <Input
              label="Email"
              type="email"
              placeholder="juan@university.edu"
              value={selectedTeacher?.email || ''}
              onChange={(e) => setSelectedTeacher({ ...selectedTeacher, email: e.target.value })}
            />
            <Input
              label="Materia"
              placeholder="Ej: Matemáticas"
              value={selectedTeacher?.subject || ''}
              onChange={(e) => setSelectedTeacher({ ...selectedTeacher, subject: e.target.value })}
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Estado
              </label>
              <select
                value={selectedTeacher?.status || 'active'}
                onChange={(e) => setSelectedTeacher({ ...selectedTeacher, status: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="active">Activo</option>
                <option value="inactive">Inactivo</option>
              </select>
            </div>
          </div>
        </Modal>
      </div>
    </DashboardLayout>
  );
};

export default Teachers;
