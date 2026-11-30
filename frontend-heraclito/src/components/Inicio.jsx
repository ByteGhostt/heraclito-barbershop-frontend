/**
 * Inicio.jsx - Pantalla de bienvenida.
 * Props: cambiarVista (para llevar al usuario a Servicios o a Agendar).
 */
function Inicio({ cambiarVista }) {
  return (
    <section className="hero">
      <p className="etiqueta">Barbería de autor</p>
      <h1>Todo fluye, <em>tu estilo permanece</em></h1>
      <p className="subtitulo">
        Reserva tu cita en línea, elige a tu barbero y tu servicio, y olvídate de las filas y los mensajes perdidos.
      </p>
      <div className="acciones">
        <button className="boton" onClick={() => cambiarVista('agendar')}>Agendar cita</button>
        <button className="boton secundario" onClick={() => cambiarVista('servicios')}>Ver servicios</button>
      </div>
    </section>
  );
}

export default Inicio;
