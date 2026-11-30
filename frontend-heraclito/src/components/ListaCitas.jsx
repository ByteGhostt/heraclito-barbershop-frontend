/**
 * ListaCitas.jsx - Tabla con las citas registradas.
 * Usa el servicio GET /citas (requiere token).
 * Props: token (token JWT de la sesión).
 */
import { useEffect, useState } from 'react';
import { listarCitas } from '../services/api.js';
import { formatoPesos } from './CatalogoServicios.jsx';

function ListaCitas({ token }) {
  const [citas, setCitas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // useEffect: se ejecuta una vez al abrir la pantalla y consulta la API.
  useEffect(() => {
    const cargar = async () => {
      const { estado, datos } = await listarCitas(token);
      if (estado === 200) setCitas(datos.datos || []);
      else setError(datos.mensaje || 'No se pudieron cargar las citas.');
      setCargando(false);
    };
    cargar();
  }, [token]);

  if (cargando) return <p className="aviso">Cargando citas...</p>;
  if (error) return <p className="aviso error">{error}</p>;

  return (
    <section>
      <h2 className="titulo">Citas registradas</h2>
      {citas.length === 0 ? (
        <p className="aviso">Todavía no hay citas agendadas.</p>
      ) : (
        <div className="tabla-caja">
          <table className="tabla">
            <thead>
              <tr><th>#</th><th>Fecha y hora</th><th>Cliente</th><th>Barbero</th><th>Servicio</th><th>Precio</th><th>Estado</th></tr>
            </thead>
            <tbody>
              {/* Una fila por cada cita; los datos del cliente, barbero y servicio vienen anidados */}
              {citas.map((c) => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  {/* La API guarda la hora en UTC; se muestra en UTC para ver la misma hora que se escribió al agendar */}
                  <td>{new Date(c.fecha_hora).toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' })}</td>
                  <td>{c.cliente ? c.cliente.nombre : c.cliente_id}</td>
                  <td>{c.barbero ? c.barbero.nombre : c.barbero_id}</td>
                  <td>{c.servicio ? c.servicio.nombre : c.servicio_id}</td>
                  <td>{formatoPesos(c.precio_total)}</td>
                  <td><span className={'estado ' + c.estado}>{c.estado}</span></td>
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
