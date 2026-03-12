/**
 * Servicio simulado de API
 * En un proyecto real, aquí iría la conexión a un backend
 */

// Simular autenticación
export const authenticateUser = async (email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email === 'admin@university.edu' && password === 'password123') {
        resolve({
          token: 'fake-jwt-token',
          userType: 'admin',
          user: {
            id: 1,
            name: 'Admin User',
            email: email,
          },
        });
      } else {
        reject(new Error('Credenciales inválidas'));
      }
    }, 1000);
  });
};

// Simular obtener docentes
export const getTeachers = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        // Aquí iría la llamada real a la API
      ]);
    }, 500);
  });
};

// Simular agregar docente
export const addTeacher = async (teacherData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: Date.now(),
        ...teacherData,
      });
    }, 500);
  });
};

// Simular obtener microcurrículos
export const getMicrocurriculums = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        // Aquí iría la llamada real a la API
      ]);
    }, 500);
  });
};

// Simular generar evaluación
export const generateExam = async (microId, unitId, weekId, topics = []) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: Date.now(),
        title: 'Evaluación Generada',
        questions: [],
        metadata: {
          microId,
          unitId,
          weekId,
          topics,
          generatedAt: new Date(),
        },
      });
    }, 2000);
  });
};
