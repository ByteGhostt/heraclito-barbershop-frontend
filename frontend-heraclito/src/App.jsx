/**
 * App.jsx - Componente principal del front-end.
 * Guarda la sesión del usuario (token) y decide qué vista mostrar.
 */
import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Inicio from './components/Inicio.jsx';
import CatalogoServicios from './components/CatalogoServicios.jsx';
import Registro from './components/Registro.jsx';
import Login from './components/Login.jsx';
import FormularioCita from './components/FormularioCita.jsx';
import ListaCitas from './components/ListaCitas.jsx';
import { leerToken, guardarToken, borrarToken, leerUsuarioDelToken } from './services/sesion.js';

function App() {
  // Vista que se está mostrando: inicio, servicios, registro, login, agendar o citas.
  const [vista, setVista] = useState('inicio');

  // Token de la sesión; si el guardado ya venció, se ignora.
  const [token, setToken] = useState(() => {
    const guardado = leerToken();
    return guardado && leerUsuarioDelToken(guardado) ? guardado : null;
  });
  const usuario = token ? leerUsuarioDelToken(token) : null;

  // Se ejecuta cuando el login es exitoso.
  const alIniciarSesion = (nuevoToken) => {
    guardarToken(nuevoToken);
    setToken(nuevoToken);
    setVista('agendar');
  };

  // Cierra la sesión y vuelve al inicio.
  const cerrarSesion = () => {
    borrarToken();
    setToken(null);
    setVista('inicio');
  };

  // Las vistas protegidas piden iniciar sesión primero.
  const vistaProtegida = (componente) => (usuario ? componente : <Login alIniciarSesion={alIniciarSesion} />);

  return (
    <>
      <Navbar vista={vista} cambiarVista={setVista} usuario={usuario} cerrarSesion={cerrarSesion} />
      <main className="contenedor">
        {vista === 'inicio' && <Inicio cambiarVista={setVista} />}
        {vista === 'servicios' && <CatalogoServicios />}
        {vista === 'registro' && <Registro irALogin={() => setVista('login')} />}
        {vista === 'login' && <Login alIniciarSesion={alIniciarSesion} />}
        {vista === 'agendar' && vistaProtegida(<FormularioCita token={token} usuario={usuario} irACitas={() => setVista('citas')} />)}
        {vista === 'citas' && vistaProtegida(<ListaCitas token={token} />)}
      </main>
      <footer className="pie">Heráclito Barbershop · SENA ADSO · GAES Code Hunters · Ficha 3336171</footer>
    </>
  );
}

export default App;
