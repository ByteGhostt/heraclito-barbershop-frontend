/**
 * CatalogoServicios.jsx - Muestra las tarjetas de los servicios de la barbería.
 * Los datos son locales porque la API aún no tiene un servicio para listar servicios.
 * Los id deben existir en la tabla Servicios (ver datos_demo.sql).
 */
export const SERVICIOS = [
  { id: 1, nombre: 'Corte + Barba', precio: 35000, duracion_min: 45, detalle: 'Corte a tijera o máquina con perfilado de barba.' },
  { id: 2, nombre: 'Corte clásico', precio: 25000, duracion_min: 30, detalle: 'Corte tradicional con acabado a navaja.' },
  { id: 3, nombre: 'Barba y perilla', precio: 20000, duracion_min: 25, detalle: 'Perfilado y cuidado de barba con toalla caliente.' }
];

// Convierte un número en pesos colombianos, por ejemplo 35000 -> $ 35.000
export const formatoPesos = (valor) => '$ ' + Number(valor).toLocaleString('es-CO');

function CatalogoServicios() {
  return (
    <section>
      <h2 className="titulo">Nuestros servicios</h2>
      <div className="rejilla">
        {/* Se recorre la lista y se crea una tarjeta por cada servicio */}
        {SERVICIOS.map((s) => (
          <article className="tarjeta" key={s.id}>
            <h3>{s.nombre}</h3>
            <p>{s.detalle}</p>
            <div className="tarjeta-pie">
              <strong>{formatoPesos(s.precio)}</strong>
              <span>{s.duracion_min} min</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default CatalogoServicios;
