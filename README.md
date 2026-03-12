# EduIA - Plataforma de Evaluaciones Automáticas

## 📚 Descripción

EduIA es una plataforma web educativa moderna donde los administradores y docentes pueden gestionar microcurrículos académicos y generar evaluaciones automáticas usando inteligencia artificial.

## 🎯 Características Principales

- **Autenticación de Usuarios**: Sistema seguro de login para administradores
- **Dashboard Administrativo**: Interfaz completa para gestión de docentes y microcurrículos
- **Gestión de Docentes**: Crear, editar y eliminar docentes
- **Gestión de Microcurrículos**: Visualizar estructura de unidades, semanas y temas
- **Generador de Evaluaciones**: Interfaz para que docentes generen evaluaciones con IA
- **Diseño Responsive**: Funciona perfecto en desktop, tablet y móvil
- **Componentes Reutilizables**: Arquitectura modular y escalable

## 🛠️ Tecnologías Utilizadas

- **React 18**: Framework de interfaz de usuario
- **Vite**: Build tool rápido y moderno
- **Tailwind CSS**: Framework de estilos utility-first
- **React Router DOM**: Enrutamiento de aplicación
- **JavaScript ES6+**: Lenguaje base

## 📁 Estructura de Carpetas

```
src/
├── assets/                 # Imágenes e iconos
├── components/
│   ├── ui/                # Componentes reutilizables (Button, Card, etc)
│   ├── layout/            # Componentes de estructura (Sidebar, Navbar, etc)
│   └── index.js           # Exportar componentes
├── pages/
│   ├── auth/              # Páginas de autenticación
│   ├── admin/             # Páginas administrativas
│   ├── teacher/           # Páginas para docentes
│   └── index.js           # Exportar páginas
├── data/                  # Mock data para desarrollo
├── services/              # Servicios de API (simulados)
├── hooks/                 # Hooks personalizados
├── utils/                 # Funciones utilitarias
├── routes/                # Configuración de rutas
├── App.jsx                # Componente principal
├── main.jsx               # Punto de entrada
└── index.css              # Estilos globales
```

## 🚀 Primeros Pasos

### Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Build para producción
npm run build
```

### Credenciales de Prueba

Para acceder al sistema, utiliza:

- **Email**: `admin@university.edu`
- **Contraseña**: `password123`

## 📖 Rutas de la Aplicación

| Ruta | Descripción |
|------|-------------|
| `/` | Login administrativo |
| `/admin/dashboard` | Dashboard principal |
| `/admin/teachers` | Gestión de docentes |
| `/admin/microcurriculums` | Gestión de microcurrículos |
| `/teacher/generate-exam` | Generador de evaluaciones |
| `/logout` | Cerrar sesión |

## 🎨 Componentes UI Disponibles

### Button
```jsx
<Button variant="primary" size="lg">
  Texto del botón
</Button>
```

**Variantes**: primary, secondary, danger, outline
**Tamaños**: sm, md, lg

### Card
```jsx
<Card clickable>
  Contenido de la tarjeta
</Card>
```

### Input
```jsx
<Input
  label="Email"
  type="email"
  placeholder="tu@email.com"
  error={errorMessage}
/>
```

### Modal
```jsx
<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Título del modal"
>
  Contenido del modal
</Modal>
```

### Badge
```jsx
<Badge variant="success">
  Activo
</Badge>
```

**Variantes**: primary, secondary, success, warning, danger, info

### Table
```jsx
<Table
  headers={['Columna 1', 'Columna 2']}
  rows={tableRows}
  actions={(idx) => <button>Editar</button>}
/>
```

### StatCard
```jsx
<StatCard
  title="Docentes"
  value={42}
  icon="👨‍🏫"
  color="green"
/>
```

## 🎯 Próximos Pasos de Desarrollo

- [ ] Integración con backend real
- [ ] Base de datos MongoDB/PostgreSQL
- [ ] Autenticación JWT real
- [ ] Integración con API de IA (OpenAI, etc)
- [ ] Sistema de descarga de evaluaciones
- [ ] Más opciones de formato de evaluación
- [ ] Sistema de datos en tiempo real con WebSockets
- [ ] Tests automáticos
- [ ] Documentación API

## 📱 Responsive Design

La aplicación está completamente optimizada para:

- **Desktop**: Experiencia completa con sidebar
- **Tablet**: Interfaz adaptada para pantallas medianas
- **Móvil**: Menú hamburguesa y layout apilado

## 🔐 Seguridad

En producción, implementar:

- Autenticación JWT válida
- HTTPS/TLS
- CORS configurado
- Rate limiting
- Validación de entrada
- Sanitización de datos

## 📝 Notas de Desarrollo

- Los datos actualmente son simulados (mock data)
- Las llamadas a API están simuladas con delays
- La autenticación es básica para desarrollo
- No hay persistencia de datos en base de datos

## 👨‍💻 Desarrollado con ❤️

Plataforma educativa moderna y escalable

---

**Versión**: 1.0.0  
**Última actualización**: Marzo 2024
