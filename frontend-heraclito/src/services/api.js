/**
 * api.js - Funciones para comunicarse con la API REST (Node.js + Express).
 * Todas devuelven el JSON de la respuesta junto con el código HTTP, para que
 * los componentes puedan mostrar los mensajes del servidor tal como llegan.
 */

// Dirección base de la API; se puede cambiar con la variable VITE_API_URL.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api/v1';

/**
 * Envía una petición a la API.
 * @param {string} ruta   Ruta del servicio, por ejemplo '/auth/login'.
 * @param {string} metodo Método HTTP: 'GET' o 'POST'.
 * @param {object} cuerpo Datos a enviar (solo en POST).
 * @param {string} token  Token JWT para las rutas protegidas.
 * @returns {Promise<{estado:number, datos:object}>}
 */
async function peticion(ruta, metodo = 'GET', cuerpo = null, token = null) {
  const cabeceras = { 'Content-Type': 'application/json' };
  if (token) cabeceras.Authorization = `Bearer ${token}`;

  try {
    const respuesta = await fetch(`${API_URL}${ruta}`, {
      method: metodo,
      headers: cabeceras,
      body: cuerpo ? JSON.stringify(cuerpo) : undefined
    });
    const datos = await respuesta.json();
    return { estado: respuesta.status, datos };
  } catch (error) {
    // Si el servidor está apagado o no hay conexión, se devuelve un mensaje claro.
    return {
      estado: 0,
      datos: { exito: false, mensaje: 'No se pudo conectar con el servidor. Verifique que la API esté encendida.' }
    };
  }
}

// Servicio de registro: POST /auth/registro
export const registrarUsuario = (usuario) => peticion('/auth/registro', 'POST', usuario);

// Servicio de inicio de sesión: POST /auth/login
export const iniciarSesion = (credenciales) => peticion('/auth/login', 'POST', credenciales);

// Servicio para agendar una cita: POST /citas/agendar (requiere token)
export const agendarCita = (cita, token) => peticion('/citas/agendar', 'POST', cita, token);

// Servicio para listar las citas: GET /citas (requiere token)
export const listarCitas = (token) => peticion('/citas', 'GET', null, token);

// Servicio para actualizar una cita: PUT /citas/:id (requiere token)
// "cambios" puede traer: estado, fecha_hora, barbero_id o servicio_id.
export const actualizarCita = (id, cambios, token) => peticion(`/citas/${id}`, 'PUT', cambios, token);

// Servicio para eliminar una cita: DELETE /citas/:id (requiere token)
export const eliminarCita = (id, token) => peticion(`/citas/${id}`, 'DELETE', null, token);
