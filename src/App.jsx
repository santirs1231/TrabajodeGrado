/**
 * Componente principal de la aplicación
 * Configura las rutas y la estructura general
 */
import AppRoutes from './routes/AppRoutes';
import './index.css';

function App() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <AppRoutes />
    </div>
  );
}

export default App;
