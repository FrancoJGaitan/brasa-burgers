# Brasa Burgers 🍔🔥

Tienda online de una hamburguesería hecha como proyecto final del curso de React de **Talento Tech**. Tiene catálogo con búsqueda y paginación, carrito persistente, autenticación con roles, compra simulada y un panel de gestión (CRUD) para administradores.

## Tecnologías

- [Vite](https://vite.dev/) + [React](https://react.dev/)
- [React Router](https://reactrouter.com/) para las rutas públicas y protegidas
- [React-Bootstrap](https://react-bootstrap.github.io/) + [Bootstrap](https://getbootstrap.com/) (importado desde `node_modules`)
- [styled-components](https://styled-components.com/) con transient props (`$prop`)
- [React Icons](https://react-icons.github.io/react-icons/)
- [React-Toastify](https://fkhadra.github.io/react-toastify/) para las notificaciones
- [React Helmet Async](https://github.com/staylor/react-helmet-async) para los títulos y las meta etiquetas
- [Firebase](https://firebase.google.com/): Authentication (email y contraseña) y Cloud Firestore
- [ImgBB](https://api.imgbb.com/) (opcional) para subir las imágenes de los productos

## Funcionalidades

- **Inicio** con hero y productos destacados (`destacado == true`).
- **Menú** (`/productos`) con `ItemListContainer`, `ItemList` e `Item`, un buscador en tiempo real que busca en todo el catálogo y paginación con `limit` + `startAfter` ("Página X de Y" con `getCountFromServer`).
- **Detalle** (`/producto/:id`) con selector de cantidad limitado por el stock.
- **Carrito** (`/carrito`) persistido en `localStorage`. Permite modificar cantidades, quitar productos, vaciar el carrito y hacer una compra simulada que guarda la orden en la colección `ordenes`.
- **Autenticación**: registro, inicio de sesión y cierre de sesión (que vacía el carrito), con los errores de Firebase traducidos al español.
- **Perfil** (`/perfil`, protegido) con email, rol y UID.
- **Gestión** (`/alta`, solo para el rol `admin`): un único formulario para crear y editar productos, con validaciones, imagen por URL o subida a ImgBB y un modal de confirmación antes de eliminar.
- **Footer** con la información de la tienda y el equipo, que se lee de la colección `equipo` (si está vacía o falla la consulta, usa un equipo de respaldo).

## Estructura

```
scripts/seed.js        Carga inicial de Firestore
src/
  components/          Componentes reutilizables (Layout, Nav, CartWidget, Item, ...)
  context/             CartContext, AuthContext y sus Providers
  data/                Productos, equipo, categorías e info de la tienda
  firebase/config.js   Inicialización de Firebase
  hooks/               useCart, useAuth, useCerrarSesion, catálogo y búsqueda
  pages/               Páginas de cada ruta
  services/            Acceso a Firestore e ImgBB
  styles/              global.css y styled-components compartidos
  utils/               Precios, texto, validaciones, roles y errores de Firebase
```

## Requisitos

- [Node.js](https://nodejs.org/) 20.6 o superior (el script de seed usa `--env-file`).
- Una cuenta de Google para crear el proyecto de Firebase.
- (Opcional) Una cuenta de [ImgBB](https://imgbb.com/) para subir imágenes desde el panel de gestión.

## 1. Configurar Firebase

1. Entrá a la [consola de Firebase](https://console.firebase.google.com/) y creá un proyecto nuevo (Google Analytics es opcional).
2. En **Compilación → Authentication → Comenzar**, habilitá el proveedor **Correo electrónico/contraseña**.
3. En **Compilación → Firestore Database → Crear base de datos**, elegí una ubicación y empezá en **modo de prueba** (así el script de seed puede escribir).
4. En **Configuración del proyecto → General → Tus apps**, agregá una app **Web** (`</>`). Copiá los valores del objeto `firebaseConfig`.

## 2. Variables de entorno

Copiá `.env.example` como `.env` en la raíz del proyecto y completalo:

```powershell
Copy-Item .env.example .env
```

| Variable | Dónde se obtiene |
| --- | --- |
| `VITE_FIREBASE_API_KEY` | `firebaseConfig.apiKey` |
| `VITE_FIREBASE_AUTH_DOMAIN` | `firebaseConfig.authDomain` |
| `VITE_FIREBASE_PROJECT_ID` | `firebaseConfig.projectId` |
| `VITE_FIREBASE_STORAGE_BUCKET` | `firebaseConfig.storageBucket` |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | `firebaseConfig.messagingSenderId` |
| `VITE_FIREBASE_APP_ID` | `firebaseConfig.appId` |
| `VITE_IMGBB_API_KEY` | Opcional. En [api.imgbb.com](https://api.imgbb.com/) → *Get API key* |

El archivo `.env` está en `.gitignore` y no se sube al repositorio.

## 3. Instalar y poblar la base de datos

```powershell
npm install
npm run seed
```

El script carga 14 productos en `productos` y el equipo en `equipo`. Los productos tienen IDs fijos, así que correrlo de nuevo actualiza los mismos documentos y no duplica nada. Los datos están en `src/data` y la app también los usa (por ejemplo, el equipo de respaldo del footer).

## 4. Asignarte el rol admin

1. Levantá la app (`npm run dev`), registrate en `/registro` e ingresá a `/perfil`.
2. Copiá tu **UID**.
3. Corré el seed pasándole el UID:

   ```powershell
   npm run seed -- --admin=TU_UID
   ```

   Esto escribe `rol: "admin"` en `usuarios/{TU_UID}`.
4. Recargá la página: vas a ver el enlace **Gestión** en el menú y podés entrar a `/alta`.

También podés hacerlo a mano desde la consola de Firestore: en la colección `usuarios`, abrí el documento con tu UID y cambiá el campo `rol` a `admin`.

## Cuentas de prueba

El script `scripts/crear-usuarios.js` crea (o actualiza, si ya existen) una cuenta **admin** para la corrección y una cuenta **cliente**. Toma los datos de estas variables del `.env`:

| Variable | Descripción |
| --- | --- |
| `USUARIO_ADMIN_EMAIL` / `USUARIO_ADMIN_PASSWORD` | Cuenta con rol `admin` |
| `USUARIO_CLIENTE_EMAIL` / `USUARIO_CLIENTE_PASSWORD` | Cuenta con rol `cliente` |

```powershell
npm run usuarios
```

Hay que correrlo antes de publicar las reglas de Firestore, igual que el seed.

## 5. Reglas de seguridad (recomendado)

El modo de prueba de Firestore vence a los 30 días. Cuando termines de cargar los datos y de asignarte el rol admin, copiá el contenido de [`firestore.rules`](firestore.rules) en **Firestore → Reglas** y publicalo. Con esas reglas:

- Cualquiera puede leer `productos` y `equipo`, pero solo un admin puede modificarlos.
- Cada usuario puede leer su documento de `usuarios` y crearlo únicamente con rol `cliente`.
- Las órdenes solo las puede crear un usuario logueado a su nombre.

Con las reglas publicadas, el seed ya no puede escribir (no inicia sesión). Si necesitás volver a correrlo, habilitá temporalmente la escritura o hacé los cambios desde la consola.

## 6. Levantar el proyecto en local

```powershell
npm run dev
```

Abrí la URL que muestra la terminal (por defecto `http://localhost:5173`).

Otros scripts:

| Script | Descripción |
| --- | --- |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve localmente el build de producción |
| `npm run lint` | Revisa el código con oxlint |
| `npm run seed` | Puebla Firestore (`-- --admin=UID` para asignar admin) |
| `npm run usuarios` | Crea las cuentas de prueba admin y cliente |

## 7. Desplegar

### Vercel

1. Subí el proyecto a un repositorio de GitHub.
2. En [vercel.com](https://vercel.com/) → **Add New → Project**, importá el repositorio. Vercel detecta Vite automáticamente (build `npm run build`, salida `dist`).
3. En **Environment Variables**, cargá las mismas variables del `.env`.
4. Hacé clic en **Deploy**. El archivo `vercel.json` redirige todas las rutas a `index.html` para que funcione React Router.

### Netlify

1. En [netlify.com](https://www.netlify.com/) → **Add new site → Import an existing project**, elegí el repositorio.
2. Configurá el comando de build `npm run build` y el directorio de publicación `dist`.
3. En **Site configuration → Environment variables**, cargá las variables del `.env`.
4. Desplegá. El archivo `public/_redirects` (`/* /index.html 200`) evita los errores 404 al recargar rutas internas.

En los dos casos, agregá el dominio del deploy en **Firebase → Authentication → Configuración → Dominios autorizados** para que el inicio de sesión funcione.
