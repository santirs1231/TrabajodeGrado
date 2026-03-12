/**
 * Página de Login del Administrador
 */
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input, Button, Card } from '../../components/ui';

export const AdminLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('admin');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Manejo del envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Validación simple
    if (!email || !password) {
      setError('Por favor completa todos los campos');
      setIsLoading(false);
      return;
    }

    // Validación de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Por favor ingresa un email válido');
      setIsLoading(false);
      return;
    }

    // Simulación de autenticación (aquí iría la lógica real)
    setTimeout(() => {
      if (email === 'admin@university.edu' && password === 'password123') {
        localStorage.setItem('authToken', 'fake-jwt-token');
        localStorage.setItem('userType', role);
        if (role === 'teacher') {
          navigate('/teacher/dashboard');
        } else {
          navigate('/admin/dashboard');
        }
      } else {
        setError('Email o contraseña incorrectos');
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center px-4">
      <Card className="w-full max-w-md shadow-xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">📚</div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">EduIA</h1>
          <p className="text-gray-600">Plataforma de Evaluaciones Automáticas</p>
        </div>

        {/* Mensaje de bienvenida */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
          <p className="text-sm text-green-800">
            <strong>Usuario de prueba:</strong><br />
            Email: <code className="bg-white px-2 py-1 rounded text-xs">admin@university.edu</code><br />
            Contraseña: <code className="bg-white px-2 py-1 rounded text-xs">password123</code><br />
            Rol: <code className="bg-white px-2 py-1 rounded text-xs">admin o teacher</code>
          </p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Email"
            type="email"
            placeholder="tu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLoading}
          />

          <Input
            label="Contraseña"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isLoading}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Rol</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="admin">Administrador</option>
              <option value="teacher">Docente</option>
            </select>
          </div>

          {/* botón iniciar */}
          <Button
            variant="primary"
            size="lg"
            className="w-full"
            disabled={isLoading}
          >
            {isLoading ? 'Autenticando...' : 'Iniciar sesión'}
          </Button>
        </form>

        {/* Footer */}
        <div className="mt-6 pt-6 border-t border-gray-200 text-center">
          <p className="text-xs text-gray-500">
            © 2024 EduIA. Plataforma de Evaluaciones Automáticas con IA
          </p>
        </div>
      </Card>
    </div>
  );
};

export default AdminLogin;
