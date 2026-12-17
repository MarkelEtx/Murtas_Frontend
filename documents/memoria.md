
# MEMORIA DEL PROYECTO — RUGBYAPP FRONTEND

## 1. Información general

### 1.1 Descripción del proyecto

RugbyApp es una aplicación web desarrollada para gestionar la actividad administrativa de un equipo de rugby.

El frontend permite a los usuarios consultar información del equipo, gestionar jugadores y controlar las multas y pagos asociados a los integrantes.

La aplicación cuenta con diferentes funcionalidades y vistas dependiendo del tipo de usuario y sus permisos.

### 1.2 Objetivo de la aplicación

El objetivo principal es centralizar la gestión del equipo en una única aplicación web, facilitando:

- La consulta de información de los jugadores.
- La gestión de altas y asociaciones de jugadores con cuentas de usuario.
- La administración de multas.
- El seguimiento de multas pendientes y pagadas.
- La consulta del historial de movimientos.
- La visualización de estadísticas generales del equipo.

### 1.3 Tipos de usuario

La aplicación contempla dos tipos principales de usuario:

**Capitán**
- Acceso al Dashboard.
- Gestión de jugadores.
- Creación de personas y jugadores.
- Administración de multas.
- Gestión de tipos de multas.
- Consulta del historial.
- Acceso a las funcionalidades administrativas.

**Jugador**
- Acceso al listado de jugadores.
- Consulta de sus propias multas.
- Consulta de información personal.
- Asociación de su cuenta con un jugador disponible.

Los permisos se controlan tanto desde el frontend como desde el backend. El frontend adapta la navegación y las vistas según el usuario autenticado.

### 1.4 Funcionalidades principales

La aplicación está organizada en las siguientes secciones:

- **Login:** autenticación de usuarios.
- **Dashboard:** resumen estadístico y económico del equipo.
- **Jugadores:** consulta, búsqueda, filtrado y gestión de jugadores.
- **Multas:** administración de las multas del equipo.
- **Mis multas:** consulta individual de multas y pagos.
- **Tipos de multas:** gestión de los tipos de sanciones.
- **Historial:** consulta de los movimientos registrados.
- **Selección de jugador:** asociación de una cuenta de usuario con un jugador existente.

### 1.5 Estado actual del proyecto

El frontend cuenta con una estructura organizada por páginas, componentes, servicios, hooks, contextos y tipos TypeScript.

Se han implementado funcionalidades de autenticación, control de acceso según el usuario, gestión de jugadores, formularios mediante modales, consulta y administración de multas, y diseño responsive.

El proyecto continúa en desarrollo, incorporando mejoras de interfaz, funcionalidades y ajustes de comportamiento.


## 2. Tecnologías y herramientas

### 2.1 React

Biblioteca principal utilizada para desarrollar la interfaz de usuario.

Se utiliza para:
- Crear componentes reutilizables.
- Construir las diferentes páginas de la aplicación.
- Gestionar estados mediante hooks.
- Controlar el ciclo de vida de los componentes.
- Actualizar la interfaz cuando cambian los datos.

### 2.2 TypeScript

Lenguaje utilizado junto con JavaScript para añadir tipado estático al proyecto.

Se utiliza para:
- Definir interfaces y tipos de datos.
- Tipar las propiedades (props) de los componentes.
- Tipar los estados y funciones.
- Definir las respuestas de los servicios.
- Detectar errores de tipos durante el desarrollo.

### 2.3 Vite

Herramienta utilizada para crear y ejecutar el entorno de desarrollo del frontend.

Se utiliza para:
- Iniciar el servidor de desarrollo.
- Procesar los archivos TypeScript y JSX.
- Gestionar la configuración del proyecto.
- Generar la versión de producción.

### 2.4 React Router

Biblioteca utilizada para gestionar la navegación entre las diferentes páginas.

Se utiliza para:
- Definir las rutas de la aplicación.
- Navegar entre páginas sin recargar el navegador.
- Crear rutas públicas y privadas.
- Controlar el acceso según el usuario autenticado.
- Organizar las páginas mediante layouts y Outlet.

Se utiliza la API de React Router mediante imports desde `react-router`.

### 2.5 CSS Modules

Sistema utilizado para organizar los estilos de los componentes y páginas.

Se utiliza para:
- Mantener los estilos separados por componente.
- Evitar conflictos entre nombres de clases CSS.
- Crear diseños responsive.
- Personalizar los estados visuales de los elementos.
- Facilitar el mantenimiento de los estilos.

Los archivos de estilos utilizan la extensión `.module.css`.

### 2.6 Context API

Herramienta de React utilizada para compartir información entre diferentes componentes sin necesidad de pasar propiedades por múltiples niveles.

Se utiliza principalmente para:
- Mantener la información del usuario autenticado.
- Compartir el estado de autenticación.
- Gestionar el cierre de sesión.
- Permitir que los componentes consulten los datos del usuario mediante hooks personalizados.

### 2.7 Fetch API

API nativa de JavaScript utilizada para realizar peticiones HTTP al backend.

Se utiliza para:
- Obtener información de jugadores.
- Consultar y gestionar multas.
- Obtener estadísticas del Dashboard.
- Crear y modificar registros.
- Gestionar la autenticación.
- Enviar y recibir información en formato JSON.

Las peticiones que necesitan mantener la sesión incluyen `credentials: "include"` para enviar las cookies de autenticación.

### 2.8 Lucide React

Biblioteca utilizada para incorporar iconos a la interfaz.

Se utiliza para:
- Representar visualmente las opciones del menú.
- Añadir iconos a botones.
- Mejorar la identificación de acciones.
- Mantener una estética uniforme en toda la aplicación.

### 2.9 Git y GitHub

Herramientas utilizadas para el control de versiones y el almacenamiento del código fuente.

Se utilizan para:
- Registrar los cambios realizados.
- Mantener un historial del desarrollo.
- Gestionar versiones del proyecto.
- Almacenar y compartir el código fuente mediante GitHub.

### 2.10 Resumen de tecnologías

| Tecnología | Utilidad |
|---|---|
| React | Construcción de interfaces |
| TypeScript | Tipado estático |
| Vite | Entorno de desarrollo y compilación |
| React Router | Navegación y rutas |
| CSS Modules | Organización de estilos |
| Context API | Estado global |
| Fetch API | Comunicación con el backend |
| Lucide React | Iconografía |
| Git | Control de versiones |
| GitHub | Repositorio remoto |


## 3. Estructura del frontend

### 3.1 Organización general

El frontend está organizado siguiendo una estructura modular, separando las páginas, componentes reutilizables, servicios, hooks, contextos, tipos y estilos.

La estructura principal del proyecto es:

```text
src/
├── assets/
├── components/
│   ├── comunes/
│   ├── jugadores/
│   ├── multas/
│   ├── personas/
│   └── routes/
│
├── constants/
├── context/
├── hooks/
├── layouts/
├── pages/
├── router/
├── services/
├── types/
│
├── App.tsx
└── main.tsx
```

### 3.2 Assets

Carpeta destinada a almacenar recursos estáticos utilizados por la aplicación.

Puede contener:
- Imágenes.
- Logotipos.
- Recursos gráficos.
- Otros archivos estáticos.

### 3.3 Components

Contiene los componentes reutilizables de la aplicación.

Se organiza por funcionalidades para facilitar su localización y mantenimiento.

#### comunes/
Componentes compartidos por diferentes páginas.

Ejemplos:
- `Modal`
- `BarraFiltros`

#### jugadores/
Componentes relacionados con la gestión y visualización de jugadores.

Ejemplos:
- `JugadorCard`
- `FormularioJugador`

#### multas/
Componentes relacionados con las multas.

Ejemplos:
- `MultaCard`
- `FormularioMulta`

#### personas/
Componentes relacionados con la creación y gestión de personas.

Ejemplo:
- `FormularioPersona`

#### routes/
Componentes encargados de controlar el acceso a las rutas.

Ejemplos:
- `PrivateRoute`
- `PublicRoute`
- `AdminRoute`
- `SeleccionJugadorRoute`

### 3.4 Constants

Contiene valores constantes utilizados en diferentes partes de la aplicación.

Ejemplo:
- `posicionesRugby.ts`: define las posiciones disponibles de un jugador de rugby.

Permite evitar repetir valores y centralizar configuraciones.

### 3.5 Context

Contiene los contextos de React utilizados para compartir información global.

Ejemplo:
- `AuthContext`: gestiona la información del usuario y el estado de autenticación.

### 3.6 Hooks

Contiene hooks personalizados para reutilizar lógica de React.

Ejemplo:
- `useAuth`: permite acceder al contexto de autenticación desde los componentes.

### 3.7 Layouts

Contiene las estructuras visuales que envuelven diferentes páginas.

Ejemplo:
- `PrivateLayout`: proporciona la estructura común de las páginas privadas, incluyendo la barra lateral y el contenido de la página mediante `Outlet`.

### 3.8 Pages

Contiene las páginas principales de la aplicación.

Cada carpeta agrupa los archivos correspondientes a una página, incluyendo su componente y sus estilos.

Páginas principales:
- `Login`
- `Dashboard`
- `Jugadores`
- `Multas`
- `MisMultas`
- `TiposMultas`
- `Historial`
- `SeleccionJugador`

### 3.9 Router

Contiene la configuración principal de navegación de la aplicación.

Se encarga de:
- Definir las rutas.
- Asociar rutas con sus páginas.
- Organizar las rutas públicas y privadas.
- Aplicar los componentes de protección.
- Definir los layouts compartidos.

Se utiliza `createBrowserRouter` de React Router.

### 3.10 Services

Contiene las funciones encargadas de comunicarse con el backend mediante Fetch API.

Cada servicio agrupa las peticiones relacionadas con una funcionalidad.

Ejemplos:
- `authService`
- `jugadorService`
- `multaService`
- `tipoMultaService`
- `dashboardService`
- `historialService`
- `temporadaService`

Los componentes utilizan estos servicios para obtener o modificar información sin tener que implementar directamente las peticiones HTTP.

### 3.11 Types

Contiene las interfaces y tipos TypeScript utilizados en la aplicación.

Ejemplos:
- `Jugador`
- `Multa`
- `TipoMulta`
- `User`
- `Temporada`

Permite mantener una estructura coherente de los datos utilizados entre componentes y servicios.

### 3.12 Archivos principales

#### App.tsx
Componente principal de la aplicación.

#### main.tsx
Punto de entrada del frontend. Se encarga de montar la aplicación en el DOM y configurar los proveedores necesarios.

### 3.13 Convención de organización

Se siguen estas convenciones:

- Cada página tiene su propia carpeta.
- Los componentes reutilizables se agrupan por funcionalidad.
- Los estilos se mantienen en archivos CSS Modules.
- Las peticiones HTTP se centralizan en servicios.
- Los tipos e interfaces se mantienen separados de los componentes.
- La lógica compartida se extrae a hooks o contextos cuando es necesario.
- Se evita mezclar la lógica de comunicación con la API directamente en la interfaz.



## 4. Funcionamiento

### 4.1 Flujo de funcionamiento

La aplicación sigue un flujo de comunicación entre la interfaz y el backend:

1. El usuario realiza una acción.
2. El frontend procesa la acción.
3. Se realiza la petición correspondiente al backend.
4. El backend procesa la información.
5. El frontend recibe la respuesta.
6. Se actualiza el estado y se muestra el resultado en la interfaz.

### 4.2 Gestión de estados

Se utilizan los hooks de React para controlar los cambios de información en la aplicación.

Principalmente:
- `useState`: gestión de estados locales.
- `useEffect`: ejecución de operaciones cuando se monta un componente o cambian sus dependencias.

Se utilizan para gestionar listados, filtros, formularios, modales, estados de carga y mensajes de error.

### 4.3 Autenticación y control de acceso

La aplicación dispone de un sistema de autenticación mediante usuario y contraseña.

Una vez iniciada la sesión:
- Se mantiene la información del usuario autenticado.
- Se comprueba si tiene un jugador asociado.
- Se adapta la navegación según sus permisos.
- Se restringe el acceso a determinadas páginas.

Se diferencian dos perfiles principales: capitán y jugador.

### 4.4 Navegación según el usuario

La navegación cambia dependiendo del usuario autenticado.

**Capitán:**
- Puede acceder a las funcionalidades administrativas.
- Puede gestionar jugadores y multas.
- Puede consultar las estadísticas generales.

**Jugador:**
- Puede consultar la plantilla.
- Puede acceder a sus propias multas.
- No tiene acceso a las funcionalidades exclusivas del capitán.

Las rutas también están protegidas para evitar el acceso a páginas no autorizadas.

### 4.5 Diseño responsive

La interfaz está adaptada a diferentes tamaños de pantalla.

Se contemplan principalmente dos versiones:

- **Escritorio:** navegación lateral y contenido principal.
- **Móvil:** adaptación de la navegación, distribución de elementos y componentes para pantallas pequeñas.

Se utilizan CSS Modules y media queries para adaptar los estilos según el tamaño de pantalla.

### 4.6 Gestión de errores y respuestas

La aplicación contempla diferentes situaciones durante su funcionamiento:

- Estados de carga mientras se obtienen datos.
- Mensajes de error cuando falla una operación.
- Confirmaciones cuando una acción se completa correctamente.
- Mensajes cuando no existen datos para mostrar.

Las operaciones asíncronas utilizan `try/catch` para controlar los errores.

## 5. Páginas y funcionalidades

### 5.1 Login

Página de acceso a la aplicación.

Permite:
- Introducir el correo electrónico.
- Introducir la contraseña.
- Validar los campos obligatorios.
- Iniciar sesión.
- Mostrar mensajes de error si las credenciales no son correctas.

Después del inicio de sesión, el usuario es redirigido según su situación:
- Si tiene un jugador asociado, accede a la aplicación.
- Si no tiene un jugador asociado, debe seleccionar uno.

### 5.2 Dashboard

Página principal de estadísticas, destinada exclusivamente al capitán.

Permite consultar una visión general de la situación del equipo.

Muestra:
- Deuda pendiente.
- Total recaudado.
- Importe total de las multas.
- Número de jugadores sancionados.
- Estadísticas de multas pagadas y pendientes.
- Ranking de jugadores con mayor deuda.
- Ranking de jugadores con más multas.

### 5.3 Jugadores

Página destinada a consultar y gestionar la plantilla del equipo.

Está disponible tanto para el capitán como para los jugadores.

Permite:
- Visualizar el listado de jugadores.
- Consultar información de cada jugador.
- Buscar jugadores por nombre.
- Filtrar jugadores según diferentes criterios.
- Consultar su posición y dorsal.
- Diferenciar jugadores activos e inactivos.

Funcionalidades exclusivas del capitán:
- Crear nuevos jugadores.
- Registrar nuevas personas.
- Gestionar la información de la plantilla.

### 5.4 Multas

Página destinada a la administración de las multas del equipo.

Su acceso está restringido al capitán.

Permite:
- Consultar las multas registradas.
- Visualizar el jugador sancionado.
- Consultar el tipo de multa.
- Consultar el importe y la fecha.
- Filtrar las multas.
- Diferenciar multas pagadas y pendientes.
- Registrar nuevas multas.
- Modificar multas existentes.
- Registrar pagos.
- Anular multas.

### 5.5 Mis multas

Página destinada a que cada jugador consulte sus propias sanciones.

Permite:
- Consultar las multas personales.
- Visualizar el motivo de cada multa.
- Consultar los importes.
- Diferenciar multas pagadas y pendientes.
- Consultar las fechas de las sanciones.
- Consultar el resumen económico personal.

Cada jugador únicamente puede consultar las multas asociadas a su propio perfil.

### 5.6 Tipos de multas

Página destinada a gestionar los diferentes tipos de sanciones que pueden aplicarse a los jugadores.

Su acceso está restringido al capitán.

Permite:
- Consultar los tipos de multas disponibles.
- Crear nuevos tipos de multas.
- Modificar tipos de multas existentes.
- Consultar la información y el importe asociado a cada tipo.

### 5.7 Historial

Página destinada a consultar los movimientos y acciones registrados en la aplicación.

Su acceso está restringido al capitán.

Permite:
- Consultar los registros históricos.
- Visualizar las acciones realizadas.
- Consultar información relacionada con los movimientos.
- Revisar la actividad registrada en la aplicación.

### 5.8 Selección de jugador

Página destinada a los usuarios que han creado una cuenta pero todavía no tienen un jugador asociado.

Permite:
- Consultar los jugadores disponibles.
- Visualizar información básica de cada jugador.
- Seleccionar un jugador.
- Asociar la cuenta del usuario con el jugador seleccionado.

Una vez realizada la asociación, el usuario puede acceder a las funcionalidades correspondientes a su perfil.



## 6. Componentes reutilizables

### 6.1 Sidebar

Componente encargado de mostrar la navegación principal de la aplicación.

Características:
- Muestra las diferentes secciones disponibles.
- Adapta las opciones según el tipo de usuario.
- Permite navegar entre páginas mediante React Router.
- Incluye la opción de cerrar sesión.
- Permite plegar y desplegar el menú en escritorio.
- Se adapta a dispositivos móviles mediante un menú inferior.
- Indica visualmente la página activa.

### 6.2 Modal

Componente genérico utilizado para mostrar ventanas emergentes.

Se utiliza principalmente para formularios y acciones que necesitan una interacción independiente de la página principal.

Características:
- Recibe un título.
- Permite mostrar contenido mediante `children`.
- Controla su apertura y cierre.
- Permite cerrar la ventana desde el botón de cierre.
- Permite cerrar al pulsar fuera del contenido.
- Utiliza el elemento HTML `dialog`.

Su reutilización evita tener que crear una estructura de modal diferente para cada funcionalidad.

### 6.3 Formularios

La aplicación utiliza componentes de formulario independientes para gestionar la creación y modificación de información.

Principales formularios:

- `FormularioJugador`: creación de jugadores.
- `FormularioPersona`: registro de nuevas personas.
- `FormularioMulta`: creación de multas.

Características comunes:
- Gestión de los valores introducidos.
- Validación de campos.
- Control de errores.
- Envío de información a los servicios correspondientes.
- Comunicación con la página que los utiliza mediante props.

### 6.4 Tarjetas

Componentes utilizados para representar información de forma visual y organizada.

Principales ejemplos:

- `JugadorCard`: muestra información de un jugador.
- `MultaCard`: muestra información de una multa.

Permiten:
- Organizar los datos en bloques independientes.
- Facilitar la lectura de la información.
- Mostrar estados mediante elementos visuales.
- Mantener un diseño uniforme.

### 6.5 Barra de filtros

Componente utilizado para facilitar la búsqueda y filtrado de información.

Permite agrupar controles de búsqueda y selección para reducir los resultados mostrados en los listados.

Se utiliza en las páginas que necesitan consultar grandes cantidades de registros.

### 6.6 Componentes de rutas

Componentes encargados de controlar el acceso a determinadas páginas.

Principales ejemplos:
- `PublicRoute`
- `PrivateRoute`
- `AdminRoute`
- `SeleccionJugadorRoute`

Comprueban el estado de autenticación y los permisos del usuario antes de permitir el acceso a una página.

### 6.7 Reutilización y comunicación entre componentes

Los componentes reciben información y funciones mediante props.

Se utiliza esta comunicación para:
- Enviar datos desde las páginas a los componentes.
- Notificar acciones realizadas en formularios.
- Actualizar listados después de crear registros.
- Controlar la apertura y cierre de modales.

Esta organización permite mantener los componentes independientes y reutilizables.


## 7. Servicios y tipos de datos

### 7.1 Servicios

Los servicios centralizan las peticiones HTTP realizadas desde el frontend hacia el backend.

Se utiliza Fetch API para enviar y recibir información en formato JSON.

Cada servicio agrupa las operaciones relacionadas con una funcionalidad de la aplicación.

#### authService

Gestiona las operaciones relacionadas con la autenticación.

Principales operaciones:
- Iniciar sesión.
- Cerrar sesión.
- Consultar el usuario autenticado.
- Registrar nuevas personas.

#### jugadorService

Gestiona las operaciones relacionadas con los jugadores.

Principales operaciones:
- Obtener el listado de jugadores.
- Consultar jugadores disponibles.
- Crear jugadores.
- Asociar una persona con un jugador.
- Obtener información de jugadores.

#### multaService

Gestiona las operaciones relacionadas con las multas.

Principales operaciones:
- Obtener el listado de multas.
- Consultar las multas personales.
- Filtrar multas.
- Crear multas.
- Modificar multas.
- Registrar pagos.
- Anular multas.

#### tipoMultaService

Gestiona los tipos de multas.

Principales operaciones:
- Obtener los tipos de multas.
- Crear tipos de multas.
- Modificar tipos de multas.

#### dashboardService

Gestiona la obtención de los datos necesarios para mostrar las estadísticas del Dashboard.

#### historialService

Gestiona la consulta de los movimientos registrados en la aplicación.

#### temporadaService

Gestiona la obtención de las temporadas disponibles.

### 7.2 Comunicación con la API

Las peticiones utilizan una dirección base configurada mediante una variable de entorno:

`VITE_API_URL`

Las peticiones que necesitan autenticación incluyen:

`credentials: "include"`

Esto permite enviar las cookies de sesión al backend.

Los servicios comprueban las respuestas HTTP y gestionan los errores para evitar que los componentes tengan que implementar directamente toda la lógica de comunicación.

### 7.3 Tipos e interfaces TypeScript

Se utilizan interfaces y tipos para definir la estructura de los datos que maneja la aplicación.

Entre los principales tipos se encuentran:

#### User

Representa al usuario autenticado.

Contiene información como:
- Identificador.
- Nombre.
- Correo electrónico.
- Jugador asociado, si existe.

#### Jugador

Representa a un integrante de la plantilla.

Contiene información como:
- Identificador.
- Nombre.
- Apodo.
- Dorsal.
- Posición.
- Capitán.
- Estado.
- Persona asociada.

#### Multa

Representa una sanción registrada.

Contiene información como:
- Identificador.
- Jugador sancionado.
- Tipo de multa.
- Temporada.
- Importe.
- Fecha.
- Estado de pago.
- Observaciones.

#### TipoMulta

Representa un tipo de sanción disponible.

Contiene información como:
- Identificador.
- Nombre.
- Descripción.
- Importe asociado.
- Estado.

#### Temporada

Representa una temporada del equipo.

Contiene información como:
- Identificador.
- Nombre.
- Fecha de inicio.
- Fecha de finalización.
- Estado de actividad.

### 7.4 Tipado de servicios y respuestas

Los servicios utilizan TypeScript para definir los datos que reciben y devuelven.

Esto permite:
- Conocer qué información espera cada función.
- Evitar errores al utilizar propiedades.
- Mantener la coherencia entre servicios y componentes.
- Facilitar el mantenimiento del código.

También se definen interfaces para representar las respuestas recibidas desde la API.

### 7.5 Gestión de errores

Los servicios comprueban si las peticiones se han realizado correctamente.

Cuando el backend devuelve un error:
- Se procesa la respuesta.
- Se obtiene el mensaje de error cuando está disponible.
- Se lanza un error para que el componente que utiliza el servicio pueda gestionarlo.

Los componentes muestran los mensajes correspondientes al usuario.

### 7.6 Validaciones

Las validaciones se realizan principalmente en los formularios antes de enviar la información.

Se comprueban aspectos como:
- Campos obligatorios.
- Formatos de datos.
- Valores numéricos.
- Coincidencia de contraseñas.
- Valores permitidos en los selectores.

Las validaciones del frontend mejoran la experiencia de usuario, pero el backend también debe validar los datos recibidos.

## 8. Diseño y estilos

### 8.1 Organización de estilos

La aplicación utiliza CSS Modules para organizar los estilos de cada página y componente.

Los archivos siguen la nomenclatura:

`NombreComponente.module.css`

Esta organización permite:
- Mantener los estilos separados por componente.
- Evitar conflictos entre nombres de clases.
- Facilitar el mantenimiento del diseño.
- Modificar una parte de la interfaz sin afectar innecesariamente a otras.

### 8.2 Diseño visual

La interfaz utiliza un diseño moderno, sencillo y orientado a facilitar la gestión del equipo.

Se busca mantener una apariencia uniforme en todas las páginas mediante:
- Colores coherentes.
- Botones con estilos comunes.
- Tarjetas para organizar la información.
- Formularios claros y estructurados.
- Espaciados y márgenes consistentes.
- Iconografía para identificar acciones y secciones.

La aplicación utiliza principalmente tonos azules como base visual, acompañados de colores de contraste para destacar elementos importantes.

### 8.3 Diseño responsive

La aplicación está adaptada para funcionar en diferentes tamaños de pantalla.

Se utilizan media queries para modificar la distribución y los estilos según el ancho disponible.

Se contemplan principalmente:
- Escritorio.
- Tablet.
- Dispositivos móviles.

El objetivo es mantener la funcionalidad y facilitar la navegación independientemente del dispositivo.

### 8.4 Adaptación móvil

En dispositivos móviles se realizan ajustes específicos en los componentes y páginas.

Entre ellos:
- Adaptación de la Sidebar a una barra de navegación inferior.
- Distribución vertical de botones cuando el espacio es limitado.
- Ajuste del tamaño de tarjetas y formularios.
- Adaptación de los filtros.
- Ajuste de márgenes y espacios.
- Adaptación de modales al tamaño de pantalla.

Se busca evitar desbordamientos horizontales y mantener los elementos accesibles.

### 8.5 Formularios y modales

Los formularios mantienen una estructura visual común para facilitar su utilización.

Se utilizan:
- Etiquetas para identificar los campos.
- Inputs para introducir información.
- Selectores para elegir opciones.
- Botones para confirmar o cancelar acciones.
- Mensajes para indicar errores y validaciones.

Los formularios que requieren una interacción independiente se muestran mediante el componente reutilizable `Modal`.

### 8.6 Estados visuales e interacción

Los elementos interactivos disponen de diferentes estados visuales para indicar su comportamiento.

Se contemplan:
- `hover`: cuando el usuario sitúa el cursor sobre un elemento.
- `active`: cuando un elemento está seleccionado o se está pulsando.
- `focus`: cuando un elemento recibe el foco.
- `disabled`: cuando una acción no está disponible.

También se utilizan indicadores visuales para diferenciar:
- Multas pagadas y pendientes.
- Jugadores activos e inactivos.
- Opciones de navegación seleccionadas.
- Estados de carga y error.

### 8.7 Accesibilidad y usabilidad

Se tienen en cuenta aspectos básicos de accesibilidad y facilidad de uso:

- Uso de etiquetas en formularios.
- Botones con funciones identificables.
- Indicadores de foco.
- Contraste entre texto y fondo.
- Iconos acompañados de información cuando es necesario.
- Adaptación de los elementos a diferentes tamaños de pantalla.

El objetivo es conseguir una interfaz clara, intuitiva y fácil de utilizar.