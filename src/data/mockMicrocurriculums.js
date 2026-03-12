/**
 * Mock data para microcurrículos
 */
export const mockMicrocurriculums = [
  {
    id: 1,
    name: 'Matemáticas I',
    teacher: 'Dr. Carlos Rodríguez',
    description: 'Fundamentos matemáticos para estudiantes de primer semestre',
    units: [
      {
        id: 1,
        name: 'Lógica y Conjuntos',
        weeks: [
          {
            id: 1,
            week: 1,
            topics: [
              { id: 1, name: 'Proposiciones y conectivos lógicos' },
              { id: 2, name: 'Teoría de conjuntos' },
              { id: 3, name: 'Operaciones entre conjuntos' },
            ],
          },
          {
            id: 2,
            week: 2,
            topics: [
              { id: 4, name: 'Relaciones y funciones' },
              { id: 5, name: 'Dominio y rango' },
            ],
          },
        ],
      },
      {
        id: 2,
        name: 'Algebra Lineal',
        weeks: [
          {
            id: 3,
            week: 3,
            topics: [
              { id: 6, name: 'Vectores en Rn' },
              { id: 7, name: 'Operaciones con vectores' },
              { id: 8, name: 'Producto punto y cruz' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 2,
    name: 'Física I',
    teacher: 'Ing. María González',
    description: 'Mecánica clásica y conceptos fundamentales de física',
    units: [
      {
        id: 3,
        name: 'Cinemática',
        weeks: [
          {
            id: 4,
            week: 1,
            topics: [
              { id: 9, name: 'Movimiento unidimensional' },
              { id: 10, name: 'Velocidad y aceleración' },
            ],
          },
          {
            id: 5,
            week: 2,
            topics: [
              { id: 11, name: 'Movimiento en dos dimensiones' },
              { id: 12, name: 'Lanzamiento de proyectiles' },
            ],
          },
        ],
      },
      {
        id: 4,
        name: 'Dinámica',
        weeks: [
          {
            id: 6,
            week: 3,
            topics: [
              { id: 13, name: 'Leyes de Newton' },
              { id: 14, name: 'Fuerzas y movimiento' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 3,
    name: 'Programación en Python',
    teacher: 'Ing. Luis Ramírez',
    description: 'Introducción a la programación con Python',
    units: [
      {
        id: 5,
        name: 'Fundamentos',
        weeks: [
          {
            id: 7,
            week: 1,
            topics: [
              { id: 15, name: 'Variables y tipos de datos' },
              { id: 16, name: 'Operadores' },
              { id: 17, name: 'Entrada y salida' },
            ],
          },
        ],
      },
      {
        id: 6,
        name: 'Estructuras de Control',
        weeks: [
          {
            id: 8,
            week: 2,
            topics: [
              { id: 18, name: 'Condicionales if-else' },
              { id: 19, name: 'Bucles for y while' },
            ],
          },
        ],
      },
      {
        id: 7,
        name: 'Funciones y Módulos',
        weeks: [
          {
            id: 9,
            week: 3,
            topics: [
              { id: 20, name: 'Definición de funciones' },
              { id: 21, name: 'Parámetros y return' },
              { id: 22, name: 'Módulos de Python' },
            ],
          },
        ],
      },
    ],
  },
];

export default mockMicrocurriculums;
