/**
 * Navbar.jsx - Barra de navegación superior.
 * Props:
 *  - vista: vista activa (para resaltar el botón).
 *  - cambiarVista: función para cambiar de vista.
 *  - usuario: datos del usuario con sesión (null si no hay sesión).
 *  - cerrarSesion: función para salir.
 */
function Navbar({ vista, cambiarVista, usuario, cerrarSesion }) {
  // Botón de menú: se marca como activo si es la vista actual.
  const Boton = ({ id, texto }) => (
    <button className={vista === id ? 'nav-boton activo' : 'nav-boton'} onClick={() => cambiarVista(id)}>
      {texto}
    </button>
  );

  return (
    <header className="navbar">
      <div className="logo" onClick={() => cambiarVista('inicio')}>HERÁCLITO <span>BARBERSHOP</span></div>
      <nav className="menu">
        <Boton id="inicio" texto="Inicio" />
        <Boton id="servicios" texto="Servicios" />
        {usuario ? (
          <>
            <Boton id="agendar" texto="Agendar" />
            <Boton id="citas" texto="Citas" />
            <span className="rol">{usuario.rol}</span>
            <button className="nav-boton salir" onClick={cerrarSesion}>Salir</button>
          </>
        ) : (
          <>
            <Boton id="login" texto="Ingresar" />
            <Boton id="registro" texto="Registrarse" />
          </>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
