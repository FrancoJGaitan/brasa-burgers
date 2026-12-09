# Brasa Burgers 🍔🔥

Proyecto final del curso de **React** de **Talento Tech**.

**Brasa Burgers** es la tienda online de una hamburguesería ficticia: permite recorrer el menú, buscar productos, armar un carrito y simular una compra. Además tiene un panel de administración para gestionar el catálogo.

- **Sitio publicado:** https://brasa-burgers-six.vercel.app
- **Repositorio:** https://github.com/FrancoJGaitan/brasa-burgers

## Cuentas de prueba

Para revisar el proyecto preparé dos cuentas, una por cada rol:

| Rol | Email | Qué puede hacer |
| --- | --- | --- |
| Administrador | `docente@brasa-burgers.test` | Todo lo del cliente, más el panel de **Gestión** (`/alta`) |
| Cliente | `cliente@brasa-burgers.test` | Comprar y ver su perfil |

Las contraseñas las envío junto con la entrega, para no publicarlas en el repositorio. También se puede crear una cuenta nueva desde **Crear cuenta**: se registra con rol `cliente`.

## Funcionalidades

### Catálogo
- **Inicio** con un hero de presentación y los productos destacados (los que tienen `destacado == true` en Firestore).
- **Menú** (`/productos`) armado con `ItemListContainer`, `ItemList` e `Item`.
- **Buscador en tiempo real** que busca por nombre, descripción y categoría en **todo el catálogo**, no solo en la página visible. Ignora mayúsculas y tildes.
- **Paginación** con `limit` y `startAfter` de Firestore, botones Anterior/Siguiente e indicador "Página X de Y" calculado con `getCountFromServer`.
- **Detalle de producto** (`/producto/:id`) con selector de cantidad limitado por el stock disponible.
- Se puede agregar al carrito desde la tarjeta del catálogo o desde el detalle.

### Carrito
- `CartContext` con `addToCart`, `removeItem`, `clearCart`, `isInCart`, cantidad por producto, cantidad total y monto total.
- La lógica vive en un reducer puro (`src/utils/carrito.js`), cubierto por tests unitarios.
- Se guarda en `localStorage`, así que se conserva al recargar la página, y se sincroniza entre pestañas abiertas.
- El `CartWidget` de la barra de navegación se actualiza en tiempo real.
- **Compra simulada:** sin sesión, el botón lleva a `/login`; con sesión, guarda la orden en la colección `ordenes`, muestra su ID y vacía el carrito.
- La orden se crea dentro de una **transacción de Firestore** que además descuenta el stock de cada producto, de modo que dos compras simultáneas no pueden vender más unidades de las que hay.
- Antes de confirmar la compra se vuelve a consultar cada producto en Firestore: si cambió el precio, bajó el stock o el producto se eliminó, el carrito se actualiza y se avisa al usuario en lugar de registrar una orden con datos viejos.

### Usuarios y roles
- Registro, inicio y cierre de sesión con **Firebase Authentication** (email y contraseña).
- Al registrarse se crea el documento `usuarios/{uid}` con rol `cliente`.
- El rol se lee desde Firestore y se expone en `AuthContext`.
- Cerrar sesión vacía el carrito y vuelve al inicio.
- Los errores de Firebase se muestran traducidos al español.
- **Perfil** (`/perfil`): saludo, email, rol y UID del usuario.

### Rutas protegidas
| Ruta | Acceso |
| --- | --- |
| `/perfil` | Cualquier usuario con sesión iniciada |
| `/alta` | Solo usuarios con rol `admin` |

Las dos usan el componente `ProtectedRoute`. Sin sesión redirige a `/login`, y con un rol insuficiente muestra un aviso de acceso denegado.

### Gestión de productos (CRUD)
- Un único formulario controlado para **crear y editar** (estado `productoAEditar`).
- Validaciones: nombre obligatorio, precio mayor a 0, stock entero mayor o igual a 0, categoría e imagen obligatorias.
- La imagen se puede cargar como URL directa o subirla a **ImgBB**.
- Antes de **eliminar** pide confirmación en un modal.
- La página se carga de forma diferida con `React.lazy` y `Suspense`.

### Experiencia de usuario
- Spinners durante las cargas y mensajes de error con opción de **reintentar**.
- Un `ErrorBoundary` evita la pantalla en blanco si una página falla al renderizar.
- Notificaciones con **React-Toastify**.
- Títulos y meta descripción por página con **React Helmet Async** (componente `Seo` reutilizable).
- Imagen de respaldo cuando una imagen no carga.
- Etiquetas ARIA, enlace para saltar al contenido y foco visible.
- Diseño responsive con **React-Bootstrap** y **styled-components** (con transient props `$`).
- Página 404 personalizada.

## Tecnologías

| Área | Herramientas |
| --- | --- |
| Base | Vite, React 19 |
| Rutas | React Router |
| Estilos | Bootstrap + React-Bootstrap, styled-components, React Icons |
| Datos y usuarios | Firebase Authentication y Cloud Firestore |
| UX | React-Toastify, React Helmet Async |
| Imágenes | API de ImgBB |
| Calidad | oxlint, tests unitarios con el test runner de Node |
| Deploy | Vercel |

## Arquitectura

En `main.jsx` los providers se anidan en este orden:

```
HelmetProvider > BrowserRouter > AuthProvider > CartProvider > App
```

`App` define las rutas dentro de un `Layout` con `Header`, `Nav` (con el `CartWidget`), `<Outlet />` y `Footer`.

### Estructura de carpetas

```
scripts/
  seed.js              Carga inicial de productos y asignación del rol admin
  crear-usuarios.js    Crea las cuentas de prueba
tests/                 Tests unitarios (node --test)
src/
  components/          Componentes reutilizables (Layout, Nav, CartWidget, Item, ProtectedRoute, ...)
  context/             CartContext y AuthContext, cada uno separado de su Provider
  data/                Productos, categorías e información de la tienda
  firebase/            Inicialización de Firebase (config.js)
  hooks/               useCart, useAuth, useCerrarSesion y hooks de catálogo y búsqueda
  pages/               Una página por ruta
  services/            Acceso a Firestore (productos, usuarios, órdenes) e ImgBB
  styles/              global.css y styled-components compartidos
  utils/               Reducer del carrito, formato de precios en ARS, texto, validaciones y errores
```

### Colecciones de Firestore

| Colección | Contenido |
| --- | --- |
| `productos` | `nombre`, `descripcion`, `precio`, `stock`, `categoria`, `imagen`, `destacado` |
| `usuarios` | Un documento por usuario (ID = UID) con `nombre`, `email` y `rol` |
| `ordenes` | `comprador`, `items`, `total`, `estado` y `fecha` de cada compra |

Las reglas de seguridad están en [`firestore.rules`](firestore.rules): cualquiera puede leer productos, solo un admin puede crearlos, editarlos o eliminarlos, un cliente con sesión únicamente puede descontar stock (al comprar), y cada usuario solo puede crear órdenes a su nombre.

## Ejecución local

Requisitos: Node.js 20.6 o superior y un proyecto de Firebase con Firestore y Authentication por email y contraseña habilitados.

1. Instalar las dependencias:
   ```bash
   npm install
   ```
2. Copiar `.env.example` como `.env` y completar los datos del proyecto de Firebase (y, opcionalmente, la API key de ImgBB).
3. Cargar los productos en Firestore:
   ```bash
   npm run seed
   ```
4. Levantar el servidor de desarrollo:
   ```bash
   npm run dev
   ```

| Script | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción en `dist/` |
| `npm run preview` | Sirve el build de producción |
| `npm run lint` | Análisis estático con oxlint |
| `npm test` | Tests unitarios de la lógica del carrito, las validaciones y las utilidades |
| `npm run seed` | Carga los productos (con `-- --admin=UID` asigna el rol admin a ese usuario) |
| `npm run usuarios` | Crea las cuentas de prueba definidas en `.env` |

## Deploy

El sitio está publicado en **Vercel** y se actualiza con cada push a `main`. Las variables de Firebase están configuradas en el proyecto de Vercel. Además, `vercel.json` (para Vercel) y `public/_redirects` (para Netlify) redirigen todas las rutas a `index.html`, de modo que React Router funciona al recargar cualquier página.

## Autor

**Franco Gaitan** · [GitHub](https://github.com/FrancoJGaitan)
