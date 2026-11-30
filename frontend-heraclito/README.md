# Heráclito Barbershop — Front-end (React JS)

Evidencia GA7-220501096-AA4-EV03 · SENA ADSO · GAES Code Hunters · Ficha 3336171

Interfaz web en **React JS** (con Vite) que consume la API REST del proyecto (Node.js + Express + MySQL):
https://github.com/Cevillalba/heraclito-barbershop-api (backend)
Repositorio del front-end: https://github.com/ByteGhostt/heraclito-barbershop-frontend

## Pantallas (componentes)
| Componente | Servicio de la API |
|---|---|
| Inicio, CatalogoServicios | — |
| Registro | POST /api/v1/auth/registro |
| Login | POST /api/v1/auth/login |
| FormularioCita | POST /api/v1/citas/agendar (token) |
| ListaCitas | GET /api/v1/citas (token) |

## Cómo ejecutarlo
1. Tener el **backend** encendido (`npm run dev` en la carpeta de la API, puerto 4000) y MySQL con la base `barbershop_db`.
2. Ejecutar `datos_demo.sql` en MySQL Workbench (crea los 3 servicios del catálogo).
3. En esta carpeta:
   ```
   npm install
   npm run dev
   ```
4. Abrir http://localhost:5173

Si la API usa otro puerto, copiar `.env.example` como `.env` y cambiar `VITE_API_URL`.

## Estructura
```
src/
├── main.jsx              punto de entrada
├── App.jsx               sesión y vista actual
├── styles.css            estilos (negro y dorado)
├── components/           Navbar, Inicio, CatalogoServicios, Registro, Login, FormularioCita, ListaCitas
└── services/             api.js (peticiones) y sesion.js (token)
```
Estándares: componentes en PascalCase, funciones y variables en camelCase, comentarios en español.

## Nota
Para agendar una cita deben existir un usuario con rol BARBERO (se crea desde Registro) y los servicios de `datos_demo.sql`.
