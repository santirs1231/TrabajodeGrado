/**
 * Configuración de rutas de la aplicación
 */
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AdminLogin, AdminDashboard, Teachers, Microcurriculums, TeacherDashboard, GenerateExam } from '../pages';

// Componente para proteger rutas
const ProtectedRoute = ({ children }) => {
  const authToken = localStorage.getItem('authToken');
  return authToken ? children : <Navigate to="/" />;
};

export const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        {/* Ruta de Login */}
        <Route path="/" element={<AdminLogin />} />

        {/* Rutas del Administrador */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/teachers"
          element={
            <ProtectedRoute>
              <Teachers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/microcurriculums"
          element={
            <ProtectedRoute>
              <Microcurriculums />
            </ProtectedRoute>
          }
        />

        {/* Rutas del Docente */}
        <Route
          path="/teacher/dashboard"
          element={
            <ProtectedRoute>
              <TeacherDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/teacher/generate-exam"
          element={
            <ProtectedRoute>
              <GenerateExam />
            </ProtectedRoute>
          }
        />

        {/* Ruta para cerrar sesión */}
        <Route
          path="/logout"
          element={
            <Logout />
          }
        />

        {/* Ruta por defecto */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

// Componente Logout
const Logout = () => {
  localStorage.removeItem('authToken');
  localStorage.removeItem('userType');
  window.location.href = '/';
  return null;
};

export default AppRoutes;
