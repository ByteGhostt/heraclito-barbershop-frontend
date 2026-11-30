/**
 * sesion.js - Manejo de la sesión del usuario en el navegador.
 * Guarda el token JWT en localStorage y lee los datos que trae el token.
 */
const CLAVE_TOKEN = 'heraclito_token';

// Lee el token guardado (devuelve null si no hay o si el navegador no permite el acceso).
export function leerToken() {
  try {
    return localStorage.getItem(CLAVE_TOKEN);
  } catch (error) {
    return null;
  }
}

// Guarda el token al iniciar sesión.
export function guardarToken(token) {
  try {
    localStorage.setItem(CLAVE_TOKEN, token);
  } catch (error) {
    /* Si no se puede guardar, la sesión dura mientras la página esté abierta. */
  }
}

// Borra el token al cerrar sesión.
export function borrarToken() {
  try {
    localStorage.removeItem(CLAVE_TOKEN);
  } catch (error) {
    /* Sin acción */
  }
}

/**
 * Obtiene los datos del usuario (id, email, rol) que vienen dentro del token JWT.
 * El token tiene tres partes separadas por punto; la del medio es un JSON en base64.
 */
export function leerUsuarioDelToken(token) {
  try {
    const parteDatos = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const datos = JSON.parse(atob(parteDatos));
    // Si el token ya venció, se considera sesión inválida.
    if (datos.exp && datos.exp * 1000 < Date.now()) return null;
    return datos;
  } catch (error) {
    return null;
  }
}
