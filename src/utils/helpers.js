/**
 * Funciones utilitarias
 */

// Formatear fecha
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

// Validar email
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

// Formatear nombre
export const formatName = (name) => {
  return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
};

// Generar ID único
export const generateId = () => {
  return Math.random().toString(36).substr(2, 9);
};

// Buscar en array
export const searchInArray = (array, searchTerm, fields) => {
  return array.filter(item =>
    fields.some(field =>
      String(item[field]).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );
};
