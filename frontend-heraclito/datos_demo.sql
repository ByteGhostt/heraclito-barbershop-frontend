-- Datos de prueba para usar el front-end (ejecutar en MySQL Workbench).
-- Los id de los servicios deben coincidir con los del catálogo del front-end.
USE barbershop_db;

INSERT INTO Servicios (id, nombre, precio, duracion_min, createdAt, updatedAt) VALUES
  (1, 'Corte + Barba',   35000, 45, NOW(), NOW()),
  (2, 'Corte clásico',   25000, 30, NOW(), NOW()),
  (3, 'Barba y perilla', 20000, 25, NOW(), NOW())
ON DUPLICATE KEY UPDATE nombre = VALUES(nombre), precio = VALUES(precio), duracion_min = VALUES(duracion_min);

SELECT * FROM Servicios;
