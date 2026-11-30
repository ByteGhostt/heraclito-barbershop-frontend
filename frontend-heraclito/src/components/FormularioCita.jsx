/**
 * FormularioCita.jsx - Formulario para agendar una cita.
 * Usa el servicio POST /citas/agendar (requiere token).
 * Props:
 *  - token: token JWT de la sesión.
 *  - usuario: datos del usuario (se usa su id como cliente_id).
 *  - irACitas: función para ir al listado después de agendar.
 */
import { useState } from 'react';
import { agendarCita } from '../services/api.js';
import { SERVICIOS, formatoPesos } from './CatalogoServicios.jsx';

function FormularioCita({ token, usuario, irACitas }) {
  const [form, setForm] = useState({ barbero_id: '', servicio_id: SERVICIOS[0].id, fecha: '', hora: '' });
  const [mensaje, setMensaje] = useState(null);
  const [enviando, setEnviando] = useState(false);

  const alCambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const alEnviar = async (e) => {
    e.preventDefault();

    // Validaciones en pantalla antes de llamar a la API.
    if (!form.barbero_id || !form.fecha || !form.hora) {
      setMensaje({ tipo: 'error', texto: 'Complete el barbero, la fecha y la hora.' });
      return;
    }
    const fechaHora = new Date(`${form.fecha}T${form.hora}`);
    if (fechaHora < new Date()) {
      setMensaje({ tipo: 'error', texto: 'La fecha y la hora deben ser futuras.' });
      return;
    }

    setEnviando(true);
    const { estado, datos } = await agendarCita(
      {
        cliente_id: usuario.id,
        barbero_id: Number(form.barbero_id),
        servicio_id: Number(form.servicio_id),
        fecha_hora: `${form.fecha} ${form.hora}:00`
      },
      token
    );
    setEnviando(false);

    if (estado === 201) {
      setMensaje({ tipo: 'ok', texto: 'Cita agendada exitosamente.' });
      setTimeout(irACitas, 1200);
    } else {
      setMensaje({ tipo: 'error', texto: datos.mensaje || 'No se pudo agendar la cita.' });
    }
  };

  return (
    <section className="formulario">
      <h2 className="titulo">Agendar cita</h2>
      <form onSubmit={alEnviar}>
        <label>Servicio
          <select name="servicio_id" value={form.servicio_id} onChange={alCambiar}>
            {SERVICIOS.map((s) => (
              <option key={s.id} value={s.id}>{s.nombre} — {formatoPesos(s.precio)}</option>
            ))}
          </select>
        </label>
        <label>Número (id) del barbero
          <input name="barbero_id" type="number" min="1" value={form.barbero_id} onChange={alCambiar} placeholder="Ej: 2" />
        </label>
        <label>Fecha
          <input name="fecha" type="date" value={form.fecha} onChange={alCambiar} />
        </label>
        <label>Hora
          <input name="hora" type="time" value={form.hora} onChange={alCambiar} />
        </label>
        <button className="boton" disabled={enviando}>{enviando ? 'Agendando...' : 'Confirmar cita'}</button>
      </form>
      {mensaje && <p className={'aviso ' + mensaje.tipo}>{mensaje.texto}</p>}
    </section>
  );
}

export default FormularioCita;
