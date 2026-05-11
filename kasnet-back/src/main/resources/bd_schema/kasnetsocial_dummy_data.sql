-- ==========================================
-- SCRIPT DE LIMPIEZA
-- ==========================================
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE proyecto_empleado;
TRUNCATE TABLE proyecto_beneficiario;
TRUNCATE TABLE fichajes;
TRUNCATE TABLE empleados;
TRUNCATE TABLE beneficiarios;
TRUNCATE TABLE tutores;
TRUNCATE TABLE proyectos;
TRUNCATE TABLE usuarios;
SET FOREIGN_KEY_CHECKS = 1;

-- ==========================================
-- 1. USUARIOS (Password: password)
-- ==========================================
INSERT INTO usuarios (email, password, rol) VALUES
('admin@kasnet.com', '$2a$10$Ik0sL2wrhlpdYEM9udPEE.7WvzgcZQYNwGdcphNt6AcM9L944CSUO', 'ROLE_ADMIN'),
('empleado1@kasnet.com', '$2a$10$Ik0sL2wrhlpdYEM9udPEE.7WvzgcZQYNwGdcphNt6AcM9L944CSUO', 'ROLE_EMPLEADO'),
('empleado2@kasnet.com', '$2a$10$Ik0sL2wrhlpdYEM9udPEE.7WvzgcZQYNwGdcphNt6AcM9L944CSUO', 'ROLE_EMPLEADO'),
('voluntario1@kasnet.com', '$2a$10$Ik0sL2wrhlpdYEM9udPEE.7WvzgcZQYNwGdcphNt6AcM9L944CSUO', 'ROLE_VOLUNTARIO'),
('voluntario2@kasnet.com', '$2a$10$Ik0sL2wrhlpdYEM9udPEE.7WvzgcZQYNwGdcphNt6AcM9L944CSUO', 'ROLE_VOLUNTARIO');

-- ==========================================
-- 2. EMPLEADOS (Vinculados a usuarios)
-- ==========================================
INSERT INTO empleados (id_usuario, dni, nombre, apellidos, telefono, email_personal, tipo_personal, fecha_contratacion, estado) VALUES
(1, '00000001A', 'Admin', 'Kasnet', '600111222', 'admin@personal.com', 'CONTRATADO', '2023-01-01', 'ACTIVO'),
(2, '00000002B', 'Carlos', 'García', '611222333', 'carlos@personal.com', 'CONTRATADO', '2023-05-15', 'ACTIVO'),
(3, '00000003C', 'Lucía', 'Martínez', '622333444', 'lucia@personal.com', 'CONTRATADO', '2023-08-20', 'ACTIVO'),
(4, '00000004D', 'Miguel', 'López', '633444555', 'miguel@personal.com', 'VOLUNTARIO', '2024-01-10', 'ACTIVO'),
(5, '00000005E', 'Ana', 'Ruiz', '644555666', 'ana@personal.com', 'VOLUNTARIO', '2024-02-05', 'ACTIVO');

-- ==========================================
-- 3. TUTORES
-- ==========================================
INSERT INTO tutores (dni, nombre, apellidos, telefono, email) VALUES
('10000001A', 'Javier', 'Fernández', '655000111', 'javier.tutor@mail.com'),
('10000002B', 'Marta', 'Sánchez', '655000222', 'marta.tutor@mail.com'),
('10000003C', 'Pedro', 'Gómez', '655000333', 'pedro.tutor@mail.com'),
('10000004D', 'Elena', 'Díaz', '655000444', 'elena.tutor@mail.com'),
('10000005E', 'David', 'Romero', '655000555', 'david.tutor@mail.com');

-- ==========================================
-- 4. BENEFICIARIOS (15 menores, 5 adultos)
-- ==========================================
INSERT INTO beneficiarios (id_tutor, dni, nombre, apellidos, fecha_nacimiento, telefono, email, direccion, situacion_laboral, estado, fecha_baja, motivo_baja) VALUES
-- 15 Menores (Asociados a tutores)
(1, '20000001A', 'Hugo', 'Fernández', '2015-05-10', '600000000', 'hugo@mail.com', 'Calle Luna 1', 'ESTUDIANTE', 'ACTIVO', NULL, NULL),
(1, '20000002B', 'Leo', 'Fernández', '2017-08-22', '600000000', 'leo@mail.com', 'Calle Luna 1', 'ESTUDIANTE', 'ACTIVO', NULL, NULL),
(2, '20000003C', 'Martina', 'Sánchez', '2014-03-15', '600000000', 'martina@mail.com', 'Avenida Sol 2', 'ESTUDIANTE', 'ACTIVO', NULL, NULL),
(2, '20000004D', 'Julia', 'Sánchez', '2016-11-05', '600000000', 'julia@mail.com', 'Avenida Sol 2', 'ESTUDIANTE', 'ACTIVO', NULL, NULL),
(2, '20000005E', 'Lucas', 'Sánchez', '2019-01-30', '600000000', 'lucas@mail.com', 'Avenida Sol 2', 'ESTUDIANTE', 'ACTIVO', NULL, NULL),
(3, '20000006F', 'Valeria', 'Gómez', '2012-07-12', '600000000', 'valeria@mail.com', 'Plaza Mayor 3', 'ESTUDIANTE', 'BAJA', '2024-05-01', 'Traslado de ciudad'),
(3, '20000007G', 'Mateo', 'Gómez', '2014-09-18', '600000000', 'mateo@mail.com', 'Plaza Mayor 3', 'ESTUDIANTE', 'ACTIVO', NULL, NULL),
(4, '20000008H', 'Sofía', 'Díaz', '2013-12-01', '600000000', 'sofia@mail.com', 'Calle Mar 4', 'ESTUDIANTE', 'ACTIVO', NULL, NULL),
(4, '20000009I', 'Alba', 'Díaz', '2015-04-14', '600000000', 'alba@mail.com', 'Calle Mar 4', 'ESTUDIANTE', 'ACTIVO', NULL, NULL),
(4, '20000010J', 'Daniel', 'Díaz', '2018-06-25', '600000000', 'daniel@mail.com', 'Calle Mar 4', 'ESTUDIANTE', 'ACTIVO', NULL, NULL),
(5, '20000011K', 'Alejandro', 'Romero', '2010-02-08', '600000000', 'alejandro@mail.com', 'Calle Rio 5', 'ESTUDIANTE', 'ACTIVO', NULL, NULL),
(5, '20000012L', 'Emma', 'Romero', '2011-10-10', '600000000', 'emma@mail.com', 'Calle Rio 5', 'ESTUDIANTE', 'BAJA', '2024-01-15', 'Falta de asistencia reiterada'),
(5, '20000013M', 'Mario', 'Romero', '2013-05-19', '600000000', 'mario@mail.com', 'Calle Rio 5', 'ESTUDIANTE', 'ACTIVO', NULL, NULL),
(1, '20000014N', 'Sara', 'Fernández', '2019-11-11', '600000000', 'sara@mail.com', 'Calle Luna 1', 'ESTUDIANTE', 'ACTIVO', NULL, NULL),
(3, '20000015O', 'Diego', 'Gómez', '2016-03-30', '600000000', 'diego@mail.com', 'Plaza Mayor 3', 'ESTUDIANTE', 'ACTIVO', NULL, NULL),

-- 5 Adultos (Sin tutor)
(NULL, '30000001P', 'Raúl', 'Navarro', '1985-05-20', '677111222', 'raul.adulto@mail.com', 'Calle Paz 10', 'DESEMPLEADO', 'ACTIVO', NULL, NULL),
(NULL, '30000002Q', 'Carmen', 'Herrera', '1990-08-15', '677222333', 'carmen.adulto@mail.com', 'Calle Sol 20', 'EMPLEADO', 'ACTIVO', NULL, NULL),
(NULL, '30000003R', 'Antonio', 'Iglesias', '1975-12-05', '677333444', 'antonio.adulto@mail.com', 'Avenida Norte 5', 'DESEMPLEADO', 'ACTIVO', NULL, NULL),
(NULL, '30000004S', 'Isabel', 'Vidal', '1960-03-22', '677444555', 'isabel.adulto@mail.com', 'Plaza Sur 8', 'JUBILADO', 'BAJA', '2024-03-10', 'Mejora de situacion personal'),
(NULL, '30000005T', 'Pablo', 'Molina', '1995-07-30', '677555666', 'pablo.adulto@mail.com', 'Calle Este 12', 'OTRO', 'ACTIVO', NULL, NULL);

-- ==========================================
-- 5. PROYECTOS (15 Proyectos de 2026)
-- ==========================================
INSERT INTO proyectos (nombre, descripcion, fecha_inicio, fecha_fin, estado) VALUES
('Apoyo Escolar Infantil 2026', 'Clases de refuerzo para niños de primaria', '2026-01-10', '2026-06-20', 'ACTIVO'),
('Taller de Informática Básica', 'Iniciación a la informática para adultos', '2026-02-01', '2026-04-30', 'FINALIZADO'),
('Comedor Solidario', 'Atención alimentaria diaria', '2026-01-01', '2026-12-31', 'ACTIVO'),
('Deporte y Valores', 'Actividades deportivas para menores', '2026-03-01', '2026-08-31', 'ACTIVO'),
('Orientación Laboral', 'Ayuda para la búsqueda de empleo', '2026-01-15', '2026-05-15', 'FINALIZADO'),
('Arte Terapia', 'Expresión artística para gestión emocional', '2026-04-01', '2026-07-31', 'ACTIVO'),
('Escuela de Padres', 'Charlas y apoyo para tutores', '2026-02-15', '2026-06-15', 'ACTIVO'),
('Excursiones Verano 2026', 'Campamento urbano de julio', '2026-07-01', '2026-07-31', 'CANCELADO'),
('Alfabetización Digital', 'Uso de móviles y trámites online', '2026-05-01', '2026-09-30', 'ACTIVO'),
('Taller de Costura', 'Aprendizaje de corte y confección', '2026-03-10', '2026-06-10', 'FINALIZADO'),
('Acompañamiento Mayores', 'Reducción de soledad no deseada', '2026-01-01', NULL, 'ACTIVO'),
('Recogida de Juguetes', 'Campaña especial de donaciones', '2026-11-01', '2026-12-31', 'ACTIVO'),
('Ocio Alternativo Juvenil', 'Salidas de fin de semana', '2026-02-01', '2026-11-30', 'ACTIVO'),
('Grupo de Apoyo Mujeres', 'Espacio seguro y empoderamiento', '2026-03-15', '2026-10-15', 'ACTIVO'),
('Taller de Cocina Saludable', 'Hábitos alimenticios para familias', '2026-04-10', '2026-05-30', 'FINALIZADO');

-- ==========================================
-- 6. PROYECTO_BENEFICIARIO (Asignaciones)
-- ==========================================
INSERT INTO proyecto_beneficiario (id_proyecto, id_beneficiario, fecha_inscripcion, estado_inscripcion, progreso_mediacion) VALUES
(1, 1, '2026-01-15', 'EN_CURSO', 'Mejora en matemáticas'),
(1, 2, '2026-01-15', 'EN_CURSO', 'Aún le cuesta lectura'),
(1, 3, '2026-01-18', 'EN_CURSO', 'Buen rendimiento general'),
(1, 6, '2026-02-01', 'ABANDONO', 'Falta por cambio de domicilio'),
(1, 11, '2026-01-15', 'EN_CURSO', 'Participativo en clase'),

(2, 16, '2026-02-02', 'FINALIZADO', 'Aprobó el curso con éxito'),
(2, 18, '2026-02-05', 'FINALIZADO', 'Superó las dificultades iniciales'),
(2, 19, '2026-02-02', 'ABANDONO', 'Dejó de asistir en marzo'),

(3, 4, '2026-01-05', 'EN_CURSO', 'Asistencia regular'),
(3, 5, '2026-01-05', 'EN_CURSO', 'Asistencia regular'),
(3, 17, '2026-01-10', 'EN_CURSO', 'Colabora recogiendo mesas'),
(3, 20, '2026-01-12', 'EN_CURSO', 'Viene todos los días'),

(4, 7, '2026-03-05', 'EN_CURSO', 'Muy integrado en el equipo'),
(4, 8, '2026-03-05', 'EN_CURSO', 'Disfruta de las actividades'),
(4, 13, '2026-03-10', 'EN_CURSO', 'A veces muestra conflictividad'),

(5, 16, '2026-01-20', 'FINALIZADO', 'Encontró trabajo en mayo'),
(5, 18, '2026-01-25', 'FINALIZADO', 'Curriculum completado');

-- ==========================================
-- 7. PROYECTO_EMPLEADO (Personal asignado)
-- ==========================================
INSERT INTO proyecto_empleado (id_proyecto, id_empleado, rol_proyecto, fecha_asignacion) VALUES
(1, 2, 'Coordinador Escolar', '2026-01-05'),
(1, 4, 'Apoyo Matemáticas', '2026-01-08'),
(2, 3, 'Profesor Informática', '2026-01-25'),
(3, 5, 'Ayudante Cocina', '2026-01-02'),
(4, 2, 'Entrenador', '2026-02-20'),
(5, 3, 'Orientador Laboral', '2026-01-10');

-- ==========================================
-- 8. FICHAJES (2 por cada empleado/voluntario: IDs 2, 3, 4, 5)
-- ==========================================
INSERT INTO fichajes (id_empleado, fecha, hora_entrada, hora_salida, observaciones) VALUES
(2, '2026-05-01', '08:00:00', '15:00:00', 'Jornada normal'),
(2, '2026-05-02', '08:05:00', '15:10:00', 'Salida tarde por reunión'),
(3, '2026-05-01', '09:00:00', '17:00:00', 'Jornada partida'),
(3, '2026-05-02', '09:00:00', '17:30:00', 'Horas extra autorizadas'),
(4, '2026-05-01', '16:00:00', '20:00:00', 'Turno voluntariado tarde'),
(4, '2026-05-02', '16:00:00', '20:00:00', 'Sin incidencias'),
(5, '2026-05-01', '10:00:00', '14:00:00', 'Apoyo comedor'),
(5, '2026-05-02', '10:00:00', '14:00:00', 'Apoyo comedor');