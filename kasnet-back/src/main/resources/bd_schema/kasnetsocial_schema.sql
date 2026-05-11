-- Crear la base de datos si no existe
CREATE DATABASE IF NOT EXISTS kasnetsocial DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE kasnetsocial;

-- --- 1. Tabla Usuarios (Independiente) ---
CREATE TABLE usuarios (
                          id_usuario INT AUTO_INCREMENT PRIMARY KEY,
                          email VARCHAR(100) NOT NULL UNIQUE,
                          password VARCHAR(255) NOT NULL,
                          rol ENUM('ROLE_ADMIN', 'ROLE_EMPLEADO', 'ROLE_VOLUNTARIO') NOT NULL DEFAULT 'ROLE_VOLUNTARIO',
                          fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- --- 2. Tabla Tutores (Independiente) ---
CREATE TABLE tutores (
                         id_tutor INT AUTO_INCREMENT PRIMARY KEY,
                         dni VARCHAR(9) UNIQUE,
                         nombre VARCHAR(100) NOT NULL,
                         apellidos VARCHAR(100) NOT NULL,
                         telefono VARCHAR(15) NOT NULL,
                         email VARCHAR(100)
);

-- --- 3. Tabla Proyectos (Independiente) ---
CREATE TABLE proyectos (
                           id_proyecto INT AUTO_INCREMENT PRIMARY KEY,
                           nombre VARCHAR(150) NOT NULL,
                           descripcion TEXT,
                           fecha_inicio DATE NOT NULL,
                           fecha_fin DATE,
                           estado ENUM('ACTIVO', 'FINALIZADO', 'CANCELADO') DEFAULT 'ACTIVO'
);

-- --- 4. Tabla Beneficiarios (Depende de Tutores) ---
CREATE TABLE beneficiarios (
                               id_beneficiario INT AUTO_INCREMENT PRIMARY KEY,
                               id_tutor INT,
                               dni VARCHAR(9) UNIQUE,
                               nombre VARCHAR(100) NOT NULL,
                               apellidos VARCHAR(100) NOT NULL,
                               fecha_nacimiento DATE NOT NULL,
                               telefono VARCHAR(15) NOT NULL,
                               email VARCHAR(100) NOT NULL,
                               direccion VARCHAR(255) NOT NULL,
                               situacion_laboral ENUM('DESEMPLEADO', 'ESTUDIANTE', 'EMPLEADO', 'JUBILADO', 'OTRO'),
                               estado ENUM('ACTIVO', 'BAJA') DEFAULT 'ACTIVO' NOT NULL,
                               fecha_baja DATE,
                               motivo_baja TEXT,
                               FOREIGN KEY (id_tutor) REFERENCES tutores(id_tutor) ON DELETE SET NULL
);

-- --- 5. Tabla Empleados (Depende de Usuarios) ---
CREATE TABLE empleados (
                           id_empleado INT AUTO_INCREMENT PRIMARY KEY,
                           id_usuario INT UNIQUE,
                           dni VARCHAR(9) NOT NULL UNIQUE,
                           nombre VARCHAR(100) NOT NULL,
                           apellidos VARCHAR(100) NOT NULL,
                           telefono VARCHAR(15),
                           email_personal VARCHAR(100),
                           tipo_personal ENUM('CONTRATADO', 'VOLUNTARIO') NOT NULL,
                           fecha_contratacion DATE NOT NULL DEFAULT CURRENT_DATE,
                           estado ENUM('ACTIVO', 'BAJA_MEDICA', 'BAJA_DEFINITIVA', 'VACACIONES', 'EXCEDENCIA') DEFAULT 'ACTIVO',
                           FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario) ON DELETE SET NULL
);

-- --- 6. Tabla Fichajes (Depende de Empleados) ---
CREATE TABLE fichajes (
                          id_fichaje INT AUTO_INCREMENT PRIMARY KEY,
                          id_empleado INT NOT NULL,
                          fecha DATE NOT NULL,
                          hora_entrada TIME NOT NULL,
                          hora_salida TIME,
                          observaciones TEXT,
                          FOREIGN KEY (id_empleado) REFERENCES empleados(id_empleado) ON DELETE CASCADE
);

-- --- 7. Tabla Proyecto_Beneficiario (N:M con Atributos) ---
CREATE TABLE proyecto_beneficiario (
                                       id_inscripcion INT AUTO_INCREMENT PRIMARY KEY,
                                       id_proyecto INT NOT NULL,
                                       id_beneficiario INT NOT NULL,
                                       fecha_inscripcion DATE NOT NULL,
                                       estado_inscripcion ENUM('EN_CURSO', 'FINALIZADO', 'ABANDONO') DEFAULT 'EN_CURSO',
                                       progreso_mediacion TEXT,
                                       FOREIGN KEY (id_proyecto) REFERENCES proyectos(id_proyecto) ON DELETE CASCADE,
                                       FOREIGN KEY (id_beneficiario) REFERENCES beneficiarios(id_beneficiario) ON DELETE CASCADE,
                                       UNIQUE(id_proyecto, id_beneficiario)
);

-- --- 8. Tabla Proyecto_Empleado (N:M con Atributos) ---
CREATE TABLE proyecto_empleado (
                                   id_asignacion INT AUTO_INCREMENT PRIMARY KEY,
                                   id_proyecto INT NOT NULL,
                                   id_empleado INT NOT NULL,
                                   rol_proyecto VARCHAR(100),
                                   fecha_asignacion DATE NOT NULL,
                                   FOREIGN KEY (id_proyecto) REFERENCES proyectos(id_proyecto) ON DELETE CASCADE,
                                   FOREIGN KEY (id_empleado) REFERENCES empleados(id_empleado) ON DELETE CASCADE,
                                   UNIQUE(id_proyecto, id_empleado)
);