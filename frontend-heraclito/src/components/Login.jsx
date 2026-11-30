/**
 * Login.jsx - Formulario de inicio de sesión.
 * Usa el servicio POST /auth/login, que devuelve un token JWT.
 * Props: alIniciarSesion (recibe el token cuando el login es correcto).
 */
import { useState } from 'react';
import { iniciarSesion } from '../services/api.js';

function Login({ alIniciarSesion }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [mensaje, setMensaje] = useState(null);
  const [enviando, setEnviando] = useState(false);

  const alCambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const alEnviar = async (e) => {
    e.preventDefault();
    if (!form.email.trim() || !form.password) {
      setMensaje('Ingrese su correo y su contraseña.');
      return;
    }
    setEnviando(true);
    const { estado, datos } = await iniciarSesion(form);
    setEnviando(false);

    if (estado === 200 && datos.token) {
      alIniciarSesion(datos.token);
    } else {
      setMensaje(datos.mensaje || 'No se pudo iniciar sesión.');
    }
  };

  return (
    <section className="formulario">
      <h2 className="titulo">Iniciar sesión</h2>
      <form onSubmit={alEnviar}>
        <label>Correo electrónico
          <input name="email" type="email" value={form.email} onChange={alCambiar} />
        </label>
        <label>Contraseña
          <input name="password" type="password" value={form.password} onChange={alCambiar} />
        </label>
        <button className="boton" disabled={enviando}>{enviando ? 'Ingresando...' : 'Ingresar'}</button>
      </form>
      {mensaje && <p className="aviso error">{mensaje}</p>}
    </section>
  );
}

export default Login;
