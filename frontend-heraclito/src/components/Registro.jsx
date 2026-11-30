/**
 * Registro.jsx - Formulario para crear una cuenta.
 * Usa el servicio POST /auth/registro.
 * Props: irALogin (lleva al usuario al login cuando el registro es exitoso).
 */
import { useState } from 'react';
import { registrarUsuario } from '../services/api.js';

function Registro({ irALogin }) {
  // Estado del formulario: un objeto con los cuatro campos.
  const [form, setForm] = useState({ nombre: '', email: '', password: '', rol: 'CLIENTE' });
  const [mensaje, setMensaje] = useState(null); // { tipo: 'ok' | 'error', texto: '...' }
  const [enviando, setEnviando] = useState(false);

  // Evento onChange: actualiza el campo que el usuario está escribiendo.
  const alCambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Evento onSubmit: valida y envía los datos a la API.
  const alEnviar = async (e) => {
    e.preventDefault();
    if (!form.nombre.trim() || !form.email.trim() || !form.password) {
      setMensaje({ tipo: 'error', texto: 'Complete todos los campos.' });
      return;
    }
    if (form.password.length < 6) {
      setMensaje({ tipo: 'error', texto: 'La contraseña debe tener mínimo 6 caracteres.' });
      return;
    }
    setEnviando(true);
    const { estado, datos } = await registrarUsuario(form);
    setEnviando(false);

    if (estado === 201) {
      setMensaje({ tipo: 'ok', texto: 'Cuenta creada. Ahora puede iniciar sesión.' });
      setTimeout(irALogin, 1200);
    } else {
      setMensaje({ tipo: 'error', texto: datos.mensaje || 'No se pudo completar el registro.' });
    }
  };

  return (
    <section className="formulario">
      <h2 className="titulo">Crear cuenta</h2>
      <form onSubmit={alEnviar}>
        <label>Nombre completo
          <input name="nombre" value={form.nombre} onChange={alCambiar} placeholder="Kevin Perdomo" />
        </label>
        <label>Correo electrónico
          <input name="email" type="email" value={form.email} onChange={alCambiar} placeholder="correo@sena.edu.co" />
        </label>
        <label>Contraseña
          <input name="password" type="password" value={form.password} onChange={alCambiar} placeholder="Mínimo 6 caracteres" />
        </label>
        <label>Rol
          <select name="rol" value={form.rol} onChange={alCambiar}>
            <option value="CLIENTE">Cliente</option>
            <option value="BARBERO">Barbero</option>
            <option value="ADMINISTRADOR">Administrador</option>
          </select>
        </label>
        <button className="boton" disabled={enviando}>{enviando ? 'Enviando...' : 'Registrarme'}</button>
      </form>
      {mensaje && <p className={'aviso ' + mensaje.tipo}>{mensaje.texto}</p>}
    </section>
  );
}

export default Registro;
