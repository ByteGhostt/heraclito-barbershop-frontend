/**
 * Pruebas unitarias del módulo de servicios (api.js).
 * Se simula fetch para comprobar qué petición se envía a la API, sin necesitar el servidor.
 */
import { describe, test, expect, vi, beforeEach } from 'vitest';
import { iniciarSesion, listarCitas, actualizarCita, eliminarCita } from '../services/api.js';

describe('Módulo de servicios (api.js)', () => {
  beforeEach(() => {
    global.fetch = vi.fn().mockResolvedValue({ status: 200, json: async () => ({ exito: true }) });
  });

  test('login envía POST con el cuerpo en JSON', async () => {
    await iniciarSesion({ email: 'a@b.co', password: '123456' });
    const [url, opciones] = fetch.mock.calls[0];
    expect(url).toMatch(/\/auth\/login$/);
    expect(opciones.method).toBe('POST');
    expect(JSON.parse(opciones.body)).toEqual({ email: 'a@b.co', password: '123456' });
  });

  test('las rutas protegidas envían el token en Authorization: Bearer', async () => {
    await listarCitas('TOKEN123');
    expect(fetch.mock.calls[0][1].headers.Authorization).toBe('Bearer TOKEN123');
  });

  test('actualizarCita usa PUT /citas/:id y eliminarCita usa DELETE /citas/:id', async () => {
    await actualizarCita(7, { estado: 'CANCELADA' }, 'T');
    await eliminarCita(7, 'T');
    expect(fetch.mock.calls[0][0]).toMatch(/\/citas\/7$/);
    expect(fetch.mock.calls[0][1].method).toBe('PUT');
    expect(fetch.mock.calls[1][1].method).toBe('DELETE');
  });

  test('si el servidor está apagado devuelve estado 0 y un mensaje claro', async () => {
    global.fetch = vi.fn().mockRejectedValue(new Error('Failed to fetch'));
    const r = await listarCitas('T');
    expect(r.estado).toBe(0);
    expect(r.datos.mensaje).toMatch(/No se pudo conectar/);
  });
});
