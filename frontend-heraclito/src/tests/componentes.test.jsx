/**
 * Pruebas unitarias de los componentes de React.
 * El módulo api.js se reemplaza por funciones simuladas (mocks) para probar cada
 * componente de forma aislada, sin depender del servidor.
 */
import { describe, test, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import * as api from '../services/api.js';
import Login from '../components/Login.jsx';
import Registro from '../components/Registro.jsx';
import FormularioCita from '../components/FormularioCita.jsx';
import ListaCitas from '../components/ListaCitas.jsx';
import CatalogoServicios, { formatoPesos } from '../components/CatalogoServicios.jsx';

vi.mock('../services/api.js', () => ({
  iniciarSesion: vi.fn(),
  registrarUsuario: vi.fn(),
  agendarCita: vi.fn(),
  listarCitas: vi.fn(),
  actualizarCita: vi.fn(),
  eliminarCita: vi.fn()
}));

beforeEach(() => vi.clearAllMocks());

describe('CatalogoServicios', () => {
  test('formatoPesos muestra el valor en pesos colombianos', () => {
    expect(formatoPesos(35000)).toBe('$ 35.000');
  });
  test('muestra una tarjeta por cada servicio', () => {
    render(<CatalogoServicios />);
    expect(screen.getByText('Corte + Barba')).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(3);
  });
});

describe('Login', () => {
  test('valida que los campos no estén vacíos (no llama a la API)', () => {
    render(<Login alIniciarSesion={vi.fn()} />);
    fireEvent.click(screen.getByRole('button', { name: 'Ingresar' }));
    expect(screen.getByText('Ingrese su correo y su contraseña.')).toBeInTheDocument();
    expect(api.iniciarSesion).not.toHaveBeenCalled();
  });
  test('con credenciales correctas entrega el token al componente padre', async () => {
    api.iniciarSesion.mockResolvedValue({ estado: 200, datos: { token: 'abc' } });
    const alIniciarSesion = vi.fn();
    const { container } = render(<Login alIniciarSesion={alIniciarSesion} />);
    fireEvent.change(container.querySelector('input[name=email]'), { target: { value: 'k@s.co' } });
    fireEvent.change(container.querySelector('input[name=password]'), { target: { value: 'Clave123' } });
    fireEvent.click(screen.getByRole('button', { name: 'Ingresar' }));
    await waitFor(() => expect(alIniciarSesion).toHaveBeenCalledWith('abc'));
  });
  test('muestra el mensaje de la API cuando las credenciales son inválidas', async () => {
    api.iniciarSesion.mockResolvedValue({ estado: 401, datos: { mensaje: 'Credenciales inválidas.' } });
    const { container } = render(<Login alIniciarSesion={vi.fn()} />);
    fireEvent.change(container.querySelector('input[name=email]'), { target: { value: 'k@s.co' } });
    fireEvent.change(container.querySelector('input[name=password]'), { target: { value: 'mala' } });
    fireEvent.click(screen.getByRole('button', { name: 'Ingresar' }));
    expect(await screen.findByText('Credenciales inválidas.')).toBeInTheDocument();
  });
});

describe('Registro', () => {
  test('rechaza contraseñas de menos de 6 caracteres', () => {
    const { container } = render(<Registro irALogin={vi.fn()} />);
    fireEvent.change(container.querySelector('input[name=nombre]'), { target: { value: 'Kevin' } });
    fireEvent.change(container.querySelector('input[name=email]'), { target: { value: 'k@s.co' } });
    fireEvent.change(container.querySelector('input[name=password]'), { target: { value: '123' } });
    fireEvent.click(screen.getByRole('button', { name: 'Registrarme' }));
    expect(screen.getByText('La contraseña debe tener mínimo 6 caracteres.')).toBeInTheDocument();
    expect(api.registrarUsuario).not.toHaveBeenCalled();
  });
});

describe('FormularioCita', () => {
  test('no permite agendar en una fecha pasada', () => {
    const { container } = render(<FormularioCita token="t" usuario={{ id: 1 }} irACitas={vi.fn()} />);
    fireEvent.change(container.querySelector('input[name=barbero_id]'), { target: { value: '2' } });
    fireEvent.change(container.querySelector('input[name=fecha]'), { target: { value: '2020-01-01' } });
    fireEvent.change(container.querySelector('input[name=hora]'), { target: { value: '10:00' } });
    fireEvent.click(screen.getByRole('button', { name: 'Confirmar cita' }));
    expect(screen.getByText('La fecha y la hora deben ser futuras.')).toBeInTheDocument();
    expect(api.agendarCita).not.toHaveBeenCalled();
  });
  test('envía cliente, barbero, servicio y fecha_hora a la API', async () => {
    api.agendarCita.mockResolvedValue({ estado: 201, datos: {} });
    const { container } = render(<FormularioCita token="t" usuario={{ id: 3 }} irACitas={vi.fn()} />);
    fireEvent.change(container.querySelector('input[name=barbero_id]'), { target: { value: '2' } });
    fireEvent.change(container.querySelector('input[name=fecha]'), { target: { value: '2030-12-16' } });
    fireEvent.change(container.querySelector('input[name=hora]'), { target: { value: '10:00' } });
    fireEvent.click(screen.getByRole('button', { name: 'Confirmar cita' }));
    await waitFor(() => expect(api.agendarCita).toHaveBeenCalledWith(
      { cliente_id: 3, barbero_id: 2, servicio_id: 1, fecha_hora: '2030-12-16 10:00:00' }, 't'));
  });
});

describe('ListaCitas', () => {
  const cita = { id: 5, fecha_hora: '2030-12-16T10:00:00.000Z', precio_total: '35000.00', estado: 'CONFIRMADA',
    cliente: { nombre: 'Kevin Perdomo' }, barbero: { nombre: 'Carlos Barbero' }, servicio: { nombre: 'Corte + Barba' } };

  test('muestra las citas que devuelve la API', async () => {
    api.listarCitas.mockResolvedValue({ estado: 200, datos: { datos: [cita] } });
    render(<ListaCitas token="t" />);
    expect(await screen.findByText('Kevin Perdomo')).toBeInTheDocument();
    expect(screen.getByText('$ 35.000')).toBeInTheDocument();
  });
  test('Cancelar envía PUT con estado CANCELADA', async () => {
    api.listarCitas.mockResolvedValue({ estado: 200, datos: { datos: [cita] } });
    api.actualizarCita.mockResolvedValue({ estado: 200, datos: {} });
    render(<ListaCitas token="t" />);
    fireEvent.click(await screen.findByRole('button', { name: 'Cancelar' }));
    await waitFor(() => expect(api.actualizarCita).toHaveBeenCalledWith(5, { estado: 'CANCELADA' }, 't'));
  });
  test('Eliminar pide confirmación antes de llamar a la API', async () => {
    api.listarCitas.mockResolvedValue({ estado: 200, datos: { datos: [cita] } });
    api.eliminarCita.mockResolvedValue({ estado: 200, datos: {} });
    render(<ListaCitas token="t" />);
    fireEvent.click(await screen.findByRole('button', { name: 'Eliminar' }));
    expect(api.eliminarCita).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Sí, eliminar' }));
    await waitFor(() => expect(api.eliminarCita).toHaveBeenCalledWith(5, 't'));
  });
  test('muestra el mensaje de permiso denegado (403) de la API', async () => {
    api.listarCitas.mockResolvedValue({ estado: 200, datos: { datos: [cita] } });
    api.actualizarCita.mockResolvedValue({ estado: 403, datos: { mensaje: 'No tiene permiso para modificar esta cita.' } });
    render(<ListaCitas token="t" />);
    fireEvent.click(await screen.findByRole('button', { name: 'Cancelar' }));
    expect(await screen.findByText('No tiene permiso para modificar esta cita.')).toBeInTheDocument();
  });
});
