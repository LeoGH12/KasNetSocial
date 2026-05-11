# KasNetSocial - Arquitectura del Ecosistema

KasNetSocial es un robusto ecosistema informático diseñado para profesionalizar la gestión interna de ONGs. El proyecto nace de la necesidad de centralizar en una única herramienta un gran abanico de operaciones complejas: la gestión cruzada de proyectos, el seguimiento pormenorizado de beneficiarios (y tutores asociados), el fichaje horario laboral de la plantilla, y la extracción masiva de analítica e impacto social.

El repositorio se divide en dos grandes subproyectos claramente delimitados, favoreciendo la escalabilidad y el desacoplamiento:

1. **Frontend (`/kasnet-front`)**: Cliente SPA basado en Angular 18.
2. **Backend (`/kasnet-back`)**: Servidor API REST construido con Java y Spring Boot.

---

## 🏗 Arquitectura y Relación Front-Back

El sistema sigue una estricta arquitectura **Cliente-Servidor**. Ambos módulos residen en procesos y puertos totalmente separados (en desarrollo, `localhost:4200` y `localhost:8080`) y no comparten memoria, código ni estado. Su única vía de comunicación es a través del protocolo **HTTP** utilizando tramas de datos estandarizadas en formato JSON.

### 1. El Cliente Frontend (Angular)
Actúa como la "cara visible" del proyecto. Es el encargado exclusivo de orquestar la **Experiencia de Usuario (UX)**.
- Dibuja la interfaz y el enrutamiento visual.
- Permite la transición fluida entre páginas sin necesidad de recargar la pestaña del navegador (Single Page Application).
- Construye y valida los formularios antes de enviarlos.

### 2. El Servidor Backend (Spring Boot)
Actúa como el verdadero "cerebro y guardián" de la información.
- Recibe peticiones, aplica las **Reglas de Negocio** y valida la consistencia real de los datos.
- Actúa como muro de contención de la seguridad gracias a la integración de Spring Security.
- Es la única capa del sistema que posee credenciales y acceso directo a los repositorios de datos.

### 3. La Base de Datos (MariaDB)
Elegida como motor relacional primario por su excepcional rendimiento, su robustez ante escrituras concurrentes y su fiabilidad. Guarda un modelo fuertemente tipado (Tercera Forma Normal) que garantiza la integridad referencial (ej: evitar que se asigne un menor a un tutor inexistente o eliminar un proyecto que tiene participantes adscritos). El backend se comunica con ella a través de **Hibernate / Spring Data JPA**, transformando la lógica de tablas en pura Orientación a Objetos en memoria.

---

## 🔄 Flujo de Información (Ejemplo End-to-End)

Para comprender cómo fluye la información en tiempo real, tomemos como ejemplo el momento en el que un empleado pulsa el botón *"Eliminar Beneficiario"*:

1. **Interacción (Frontend):** El usuario hace clic en el botón en el cliente de Angular. Angular congela momentáneamente la UI y despliega un modal de seguridad preguntando por confirmación.
2. **Petición Segura:** Una vez confirmado, el servicio `BeneficiarioService` en Angular estructura una petición de red `DELETE /api/beneficiarios/{id}`. El interceptor central del frontend incrusta automáticamente el token **JWT (JSON Web Token)** de sesión en la cabecera HTTP antes de que salga al exterior.
3. **Muro de Seguridad (Backend):** La petición llega al puerto 8080. El filtro `JwtAuthenticationFilter` de Spring Boot intercepta el paquete. Lee el token criptográfico, asegura que no ha sido manipulado, comprueba su caducidad y descifra a qué usuario y rol (ej. `ROLE_EMPLEADO`) le pertenece.
4. **Verificación de Permisos:** El endpoint comprueba mediante su `SecurityFilterChain` si ese rol tiene permiso para ejecutar la ruta solicitada. Si todo es lícito, da paso al controlador.
5. **Transacción en DB:** El servicio de Java elimina en cascada las asociaciones (Proyectos, Historiales) y finalmente borra el registro original emitiendo un script SQL (`DELETE FROM...`) a MariaDB.
6. **Finalización:** Spring Boot encapsula el éxito de la operación en un Código HTTP `204 No Content` o `200 OK`. Al llegar la respuesta afirmativa a Angular, el cliente reactivo borra visualmente la fila de la tabla sin refrescar la página y muestra un mensaje de éxito al empleado.

---

Este README es únicamente una vista macroscópica. Para conocer los detalles exhaustivos de instalación, requerimientos o código fuente de cada área, visite la documentación específica de los subdirectorios:

👉 **[Documentación del Servidor Backend (API)](kasnet-back/README.md)**  
👉 **[Documentación del Cliente Frontend (UI)](kasnet-front/README.md)**
