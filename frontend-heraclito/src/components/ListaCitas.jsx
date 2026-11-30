/**
 * ListaCitas.jsx - Tabla con las citas registradas.
 * Usa los servicios:
 *  - GET    /citas      (listar, requiere token)
 *  - PUT    /citas/:id  (cancelar la cita, requiere token)
 *  - DELETE /citas/:id  (eliminar la cita, requiere token)
 * Props: token (token JWT de la sesión).
 */
import { useCallback, useEffect, useState } from 'react';
import { listarCitas, actualizarCita, eliminarCita } from '../services/api.js';
import { formatoPesos } from './CatalogoServicios.jsx';

function ListaCitas({ token }) {
  const [citas, setCitas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [aviso, setAviso] = useState(null);           // { tipo: 'ok' | 'error', texto }
  const [porEliminar, setPorEliminar] = useState(null); // id de la cita que espera confirmación

  // Consulta las citas en la API y actualiza la tabla.
  const cargar = useCallback(async () => {
    const { estado, datos } = await listarCitas(token);
    if (estado === 200) {
      setCitas(datos.datos || []);
      setError(null);
    } else {
      setError(datos.mensaje || 'No se pudieron cargar las citas.');
    }
    setCargando(false);
  }, [token]);

  // useEffect: se ejecuta al abrir la pantalla.
  useEffect(() => {
    cargar();
  }, [cargar]);

  // Cambia el estado de la cita a CANCELADA (PUT).
  const cancelar = async (id) => {
    const { estado, datos } = await actualizarCita(id, { estado: 'CANCELADA' }, token);
    setAviso(estado === 200
      ? { tipo: 'ok', texto: `La cita #${id} fue cancelada.` }
      : { tipo: 'error', texto: datos.mensaje || 'No se pudo cancelar la cita.' });
    if (estado === 200) cargar();
  };

  // Elimina la cita (DELETE) después de que el usuario confirma.
  const eliminar = async (id) => {
    setPorEliminar(null);
    const { estado, datos } = await eliminarCita(id, token);
    setAviso(estado === 200
      ? { tipo: 'ok', texto: `La cita #${id} fue eliminada.` }
      : { tipo: 'error', texto: datos.mensaje || 'No se pudo eliminar la cita.' });
    if (estado === 200) cargar();
  };

  if (cargando) return <p className="aviso">Cargando citas...</p>;
  if (error) return <p className="aviso error">{error}</p>;

  return (
    <section>
      <h2 className="titulo">Citas registradas</h2>
      {aviso && <p className={'aviso ' + aviso.tipo}>{aviso.texto}</p>}
      {citas.length === 0 ? (
        <p className="aviso">Todavía no hay citas agendadas.</p>
      ) : (
        <div className="tabla-caja">
          <table className="tabla">
            <thead>
              <tr><th>#</th><th>Fecha y hora</th><th>Cliente</th><th>Barbero</th><th>Servicio</th><th>Precio</th><th>Estado</th><th>Acciones</th></tr>
            </thead>
            <tbody>
              {/* Una fila por cita; cliente, barbero y servicio vienen anidados desde la API */}
              {citas.map((c) => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  {/* La API devuelve la hora en UTC; el navegador la convierte a la hora local (Colombia) */}
                  <td>{new Date(c.fecha_hora).toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short' })}</td>
                  <td>{c.cliente ? c.cliente.nombre : c.cliente_id}</td>
                  <td>{c.barbero ? c.barbero.nombre : c.barbero_id}</td>
                  <td>{c.servicio ? c.servicio.nombre : c.servicio_id}</td>
                  <td>{formatoPesos(c.precio_total)}</td>
                  <td><span className={'estado ' + c.estado}>{c.estado}</span></td>
                  <td className="acciones-celda">
                    {porEliminar === c.id ? (
                      <>
                        <button className="mini peligro" onClick={() => eliminar(c.id)}>Sí, eliminar</button>
                        <button className="mini" onClick={() => setPorEliminar(null)}>No</button>
                      </>
                    ) : (
                      <>
                        {c.estado === 'CONFIRMADA' && (
                          <button className="mini" onClick={() => cancelar(c.id)}>Cancelar</button>
                        )}
                        <button className="mini peligro" onClick={() => setPorEliminar(c.id)}>Eliminar</button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default ListaCitas;
