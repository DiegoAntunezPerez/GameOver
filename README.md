# GAMEOVER

> Servidor **Backend** desarrollado con **Node.js**, **Express** y **MongoDB (Atlas)**.  
> Incluye autenticación con **JWT**, gestión de **roles (user / admin)**, subida y eliminación de imágenes en **Cloudinary**, y una relación entre **Usuarios** y **Videojuegos favoritos**.

### Juegos

- CRUD completo: crear, listar, editar y eliminar juegos.
- Subida y eliminación de imagen asociada al juego en Cloudinary.
- Relación con usuarios mediante `favorites`.

### Roles y permisos

```sh
                                                   #USERS:
- Registro de usuarios (rol por defecto: "user").
- Login con token JWT.
- Subida de imagen de perfil al registrarse o editar.
- Eliminación automática de imagen en Cloudinary al borrar el usuario.
- CRUD completo (registrar, loguear, editar, eliminar, obtener usuario, asignar rol (solo admins), añadir/eliminar favoritos).
- Solo el propio usuario o un admin pueden editar o borrar la cuenta.
- Array de juegos favoritos sin duplicados.

                                                  #ADMINS:
- CRUD completo sobre juegos.
- Subida y eliminación de imágenes en Cloudinary.
- Control total sobre usuarios y roles.
```

## Endpoints principales

#### USERS

| Método | Endpoint                                 | Descripción                | Protection      |
| ------ | ---------------------------------------- | -------------------------- | --------------- |
| POST   | /api/users/register                      | Registro de usuario        | Pública         |
| POST   | /api/users/login                         | Login y obtención de token | Pública         |
| GET    | /api/users/:id                           | Obtener usuario por ID     | isAuth          |
| PUT    | /api/users/:id                           | Editar usuario             | isAuth          |
| PATCH  | /api/users/:id/role                      | Cambiar rol (solo admin)   | isAuth, isAdmin |
| PUT    | /api/users/:id/favorites/:gameId/:action | Añadir favorito            | isAuth          |
| DELETE | /api/users/:id                           | Eliminar usuario           | isAuth          |

#### GAMES

| Método | Endpoint       | Descripción                 | Protection      |
| ------ | -------------- | --------------------------- | --------------- |
| GET    | /api/games     | Listar juegos               | Pública         |
| GET    | /api/games/:id | Obtener juego por ID        | Pública         |
| POST   | /api/games     | Crear juego (solo admin)    | isAuth, isAdmin |
| PUT    | /api/games/:id | Editar juego (solo admin)   | isAuth, isAdmin |
| DELETE | /api/games/:id | Eliminar juego (solo admin) | isAuth, isAdmin |

### Rutas Generales

- `Games:` ('/api/games', gameRoutes)
- `Users:` ('/api/users', userRoutes)

## Tecnologías utilizadas

| Pluggins           | README                                |
| ------------------ | ------------------------------------- |
| Node.js            | Entorno de ejecución para JavaScript  |
| Expres             | Framework para el servidor.           |
| MongoDB + Mongoose | Base de datos NoSQL y ODM.            |
| Cloudinary         | Almacenamiento de imágenes en la nube |
| Multer             | Middleware para manejo de archivos.   |
| JWT (jsonwebtoken) | Autenticación por token               |
| Bcrypt             | Encriptado de contraseñas             |
| Dotenv             | Variables de entorno.                 |
| Nodemon            | Desarrollo en caliente                |

## Clona el repositorio

```bash
git clone https://github.com/DiegoAntunezPerez/GameOver.git
```

## Instalación y configuración

1. Clonar el repositorio.
2. Instalar dependencias con `npm install`.
3. Configurar variables de entorno (.env).
4. Ejecutar `npm run dev`.

## Usuario ADMIN:

    "email": "diego@gmail.com",
    "password": "1234diego"

## Estructura del proyecto

```sh
src/api/controllers
src/api/models
src/api/routes
src/config
src/middlewares
src/utils
```

## IMAGENES

##### Arquitectura VSC

![Arquitectura VSC](./public/assets/arquitectura.png)

##### Base de datos USERS (MongoDB)

![Users](./public/assets/Users%20Mongo.png)

##### Base de datos GAMES (MongoDB)

![Games](./public/assets/games%20Mongo.png)

##### Imágenes en Cloudinary

![Cloudinary](./public/assets/cloudinary.png)

##### Imágenes de Insomnia

![Insomnia](./public/assets/Insomnia.png)

## Autor

Diego Antúnez Pérez | Desarrollador Full Stack
