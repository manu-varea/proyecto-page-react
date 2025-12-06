# 🛍️ E-commerce React - Comercio Independiente

E-commerce moderno desarrollado con React, Vite y Context API. Incluye gestión completa de productos, carrito de compras, autenticación de usuarios y panel de administración con CRUD completo.

##  Características Principales

###  Autenticación
-  Sistema de login/registro con validación
-  Rutas protegidas con Context API
-  Roles de usuario (Admin/Usuario)
-  Persistencia de sesión con localStorage

###  Carrito de Compras
-  Agregar/eliminar productos
-  Actualizar cantidades
-  Persistencia del carrito
-  Cálculo automático de totales
-  Modal de confirmación antes de eliminar

###  Gestión de Productos
-  Catálogo completo con FakeStore API
-  CRUD completo con MockAPI (Solo Admin)
-  Búsqueda en tiempo real
-  Filtros por categoría
-  Ordenamiento múltiple
-  Paginación

###  UI/UX
-  Diseño responsive (mobile-first)
-  Animaciones y transiciones fluidas
-  Notificaciones toast
-  Componentes reutilizables con Styled Components
-  Estados de carga
-  Manejo de errores

###  Accesibilidad y SEO
-  React Helmet para meta tags
-  Etiquetas ARIA
-  Navegación por teclado
-  Semántica HTML

##  Tecnologías Utilizadas

### Core
- **React 18** - Biblioteca principal
- **Vite** - Build tool y dev server
- **React Router v6** - Enrutamiento
- **Context API** - Gestión de estado global

### Estilos
- **Styled Components** - CSS-in-JS
- **Bootstrap 5** - Sistema de grillas

### APIs y Datos
- **Axios** - Cliente HTTP
- **MockAPI** - CRUD personalizado
- **Formspree** - Formulario de contacto

### UI/UX
- **React Icons** - Iconografía
- **React Toastify** - Notificaciones
- **React Helmet Async** - Meta tags dinámicos

##  Requisitos Previos

- Node.js v18 o superior
- npm o yarn
- Cuenta en [MockAPI](https://mockapi.io/)

##  Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/ecommerce-react.git
cd ecommerce-react
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
VITE_MOCK_API_URL=https://tu-proyecto.mockapi.io/api/v1
```

### 4. Configurar MockAPI

1. Ve a [mockapi.io](https://mockapi.io/)
2. Crea un nuevo proyecto
3. Crea un endpoint llamado `products` con estos campos:

```json
{
  "id": "auto-generated",
  "title": "string",
  "price": "number",
  "description": "string",
  "category": "string",
  "image": "string"
}
```

4. Copia la URL de tu API y actualiza el `.env`

### 5. Ejecutar el proyecto

```bash
npm run dev
```

El proyecto estará disponible en `http://localhost:3000`

##  Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── common/         # Componentes comunes
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── LoadingSpinner.jsx
│   │   └── ConfirmModal.jsx
│   ├── products/       # Componentes de productos
│   │   ├── ProductCard.jsx
│   │   ├── ProductList.jsx
│   │   ├── ProductForm.jsx
│   │   └── SearchBar.jsx
│   └── cart/           # Componentes del carrito
│       ├── CartItem.jsx
│       └── CartSummary.jsx
├── context/            # Context API
│   ├── CartContext.jsx
│   └── AuthContext.jsx
├── hooks/              # Custom hooks
├── pages/              # Páginas principales
│   ├── Home.jsx
│   ├── Store.jsx
│   ├── Cart.jsx
│   ├── Login.jsx
│   └── AdminProducts.jsx
├── routes/             # Configuración de rutas
│   ├── AppRoutes.jsx
│   └── ProtectedRoute.jsx
├── services/           # Servicios API
│   ├── api.js
│   └── mockApiService.js
├── styles/             # Estilos globales
│   ├── GlobalStyles.js
├── utils/              # Utilidades
│   ├── validators.js
│   └── formatters.js
├── App.jsx
└── main.jsx
```

##  Credenciales de Prueba

### Usuario Admin
- **Email:** admin@ecommerce.com
- **Contraseña:** admin123
- **Acceso:** Panel de administración + todas las funciones

### Usuario Regular
- **Email:** user@ecommerce.com
- **Contraseña:** user123
- **Acceso:** Funciones básicas (carrito, compras)

##  Funcionalidades por Página

###  Home (`/`)
- Hero section
- Productos destacados
- Sección de reseñas de clientes
- Footer con formulario de contacto

###  Store (`/store`)
- Catálogo completo de productos
- Búsqueda en tiempo real
- Filtros por categoría
- Ordenamiento (precio, nombre, rating)
- Paginación (12 productos por página)
- Agregar al carrito

###  Cart (`/cart`) - Protegida
- Lista de productos en el carrito
- Actualizar cantidades
- Eliminar productos (con confirmación)
- Cálculo de totales
- Aplicar cupones (simulado)
- Proceder al pago

###  Login (`/login`)
- Formulario de inicio de sesión
- Formulario de registro
- Validación en tiempo real
- Credenciales de prueba visibles

###  Admin (`/admin/products`) - Solo Admin
- Lista de productos personalizados (MockAPI)
- Crear nuevo producto
- Editar producto existente
- Eliminar producto (con confirmación)
- Validación completa de formularios
- Vista previa de imágenes

##  Responsive Design

El proyecto está optimizado para:
-  Mobile (< 576px)
-  Tablet (576px - 992px)
-  Desktop (> 992px)

##  Paleta de Colores

```css
Primary: #813e08
Primary Dark: #5e2d06
Secondary: #1c190c
Accent: #e74c3c
Background: #f8f9fa
Text: #222
```

##  Validaciones Implementadas

### Productos
- Nombre: 3-100 caracteres
- Precio: Mayor a 0, máximo $999,999
- Descripción: 10-500 caracteres
- Categoría: Obligatoria
- Imagen: URL válida

### Login/Registro
- Email: Formato válido
- Contraseña: Mínimo 6 caracteres
- Confirmación de contraseña: Debe coincidir

##  Autor

**Manuel Varea**

- GitHub: [@manu-varea](https://github.com/manu-varea)
- LinkedIn: [manuel-antonio-varea](https://www.linkedin.com/in/manuel-antonio-varea/)
