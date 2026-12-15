
# 🏉 RugbyApp

Aplicación web para la gestión de un equipo de rugby. Permite administrar jugadores, controlar multas, gestionar temporadas y consultar estadísticas e historiales de actividad.

## 📋 Descripción

RugbyApp es una aplicación desarrollada para facilitar la gestión interna de un equipo de rugby, centralizando la información de sus jugadores y el control de las sanciones económicas.

La aplicación cuenta con un sistema de autenticación y permisos según el rol del usuario, diferenciando entre capitanes y jugadores.

## ✨ Funcionalidades

### 🔐 Autenticación
- Inicio y cierre de sesión.
- Gestión de sesiones mediante cookies.
- Protección de rutas privadas.
- Selección y asociación de jugador con una cuenta.
- Control de acceso según los permisos del usuario.

### 👥 Gestión de jugadores
- Visualización de la plantilla.
- Búsqueda de jugadores.
- Filtros por estado: activos, inactivos y todos.
- Creación de jugadores.
- Registro de personas y cuentas de usuario.
- Asociación de personas con jugadores.
- Visualización de información como nombre, apodo, dorsal y posición.

### 💶 Gestión de multas
- Consulta de multas.
- Filtrado por jugador y temporada.
- Creación de nuevas multas.
- Registro de pagos.
- Consulta de multas personales.
- Visualización del estado de cada multa.
- Registro de observaciones.

### 🏷️ Tipos de multas
- Consulta de tipos de multas.
- Creación de nuevos tipos.
- Modificación de tipos existentes.
- Gestión del importe base y descripción.
- Activación y desactivación de tipos.

### 📊 Dashboard
- Resumen económico de las multas.
- Total recaudado.
- Deuda pendiente.
- Jugadores sancionados.
- Estadísticas de multas pagadas y pendientes.
- Rankings de jugadores.


### 📜 Historial
- Registro de acciones realizadas en la aplicación.
- Consulta de cambios y operaciones.
- Identificación del usuario que realiza cada acción.

## 🛠️ Tecnologías utilizadas

### Frontend
- React
- TypeScript
- Vite
- React Router
- CSS Modules
- Lucide React
- Fetch API
- Context API

### Backend
La aplicación utiliza una API REST desarrollada con Node.js, Express y Sequelize.

### Base de datos
- PostgreSQL
- Mongo DB

## 📁 Estructura del proyecto

```text
src/
├── components/
│   ├── comunes/
│   ├── jugadores/
│   ├── multas/
│   ├── personas/
│   └── routes/
│
├── constants/
│
├── context/
│
├── hooks/
│
├── layouts/
│
├── pages/
│   ├── Dashboard/
│   ├── Historial/
│   ├── Jugadores/
│   ├── Login/
│   ├── Multas/
│   ├── SeleccionJugador/
│   └── TiposMultas/
│
├── services/
│
├── types/
│
├── router/
│
└── main.tsx
```

## ⚙️ Instalación

### 1. Clonar el repositorio

```bash
git clone URL_DEL_REPOSITORIO
```

### 2. Acceder al proyecto

```bash
cd rugbyapp
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Configurar las variables de entorno

Crear un archivo `.env` en la raíz del proyecto:

```env
VITE_API_URL="tu URL"
```

La URL debe coincidir con la dirección donde se encuentre funcionando el backend.

### 5. Ejecutar el proyecto

```bash
npm run dev
```

Vite iniciará el servidor de desarrollo y mostrará la dirección local de la aplicación.

## 🔑 Roles y permisos

La aplicación diferencia dos tipos de usuarios:

### Capitán
- Acceso al Dashboard.
- Gestión de jugadores.
- Creación de personas y jugadores.
- Gestión de tipos de multas.
- Creación y administración de multas.
- Consulta del historial.

### Jugador
- Acceso a la plantilla.
- Consulta de sus propias multas.
- Registro de pagos de sus multas, según los permisos establecidos.
- Acceso a las funcionalidades permitidas para su rol.

Los permisos también se comprueban en el backend para proteger las operaciones y los datos.

## 🎨 Interfaz

La aplicación utiliza una interfaz basada en componentes reutilizables y CSS Modules para mantener los estilos organizados y evitar conflictos entre componentes.

Incluye:
- Tarjetas informativas.
- Filtros y buscadores.
- Modales reutilizables.
- Formularios controlados.
- Diseño adaptable a diferentes tamaños de pantalla.

## 🚀 Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm install` | Instala las dependencias |
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Genera la versión de producción |
| `npm run preview` | Previsualiza la versión de producción |

## 🔒 Seguridad

- Autenticación mediante JWT.
- Cookies HttpOnly.
- Protección de rutas.
- Control de permisos por rol.
- Validación de datos en el backend.
- Contraseñas cifradas en el servidor.

## 👨‍💻 Desarrollo

Proyecto desarrollado como aplicación de gestión para un equipo de rugby, utilizando React y TypeScript en el frontend y una API REST para la gestión de los datos.

---

**RugbyApp 🏉**
