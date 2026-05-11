# KasNetSocial - Backend API

KasNetSocial es una plataforma integral de gestión sociocomunitaria diseñada para ONGs y asociaciones. Este sistema permite centralizar la gestión de proyectos sociales, el control de personal (empleados y voluntarios), el seguimiento de beneficiarios (menores y adultos) y la generación automática de informes analíticos de impacto social.

## Tecnologías y Stack Técnico

El proyecto utiliza un conjunto de tecnologías modernas para garantizar la seguridad y el rendimiento:

* **Lenguaje:** Java 21 (LTS)
* **Framework:** Spring Boot 3.4.x
* **Seguridad:** Spring Security con Autenticación Stateless JWT (JSON Web Tokens)
* **Base de Datos:** MariaDB (Desplegada mediante Docker)
* **Persistencia:** Spring Data JPA con Hibernate
* **Documentación y Reportes:** Apache POI (Excel/Word) y Lowagie iText (PDF)
* **Gestión de Dependencias:** Maven
* **Productividad:** Lombok

## Metodología y Patrones de Diseño

Se ha seguido una arquitectura limpia dividida en capas para garantizar la escalabilidad:

### 1. Patrón DTO (Data Transfer Object)
Desacoplamiento total entre las entidades puras de la base de datos y la información servida al Frontend. Esto evita la exposición de datos sensibles (como hashes de contraseñas) y resuelve dependencias circulares (Jackson).

```java
// Ejemplo: Exponemos la información sin el ID técnico ni la contraseña
public record UsuarioDTO(
    String email,
    String rol,
    boolean activo
) {}
```

### 2. Patrón Factory (Servicios de Mapeo)
Implementación de servicios especializados para la conversión de objetos (Entidad ↔ DTO), aislando la lógica de transformación del flujo de negocio.

```java
@Service
public class UsuarioFactory {
    public UsuarioDTO crearUsuarioDTO(Usuario u) {
        return new UsuarioDTO(u.getEmail(), u.getRol().name(), u.isActivo());
    }
}
```

### 3. Seguridad Basada en Roles (RBAC) y JWT
La aplicación utiliza un robusto sistema de control de acceso basado en roles (RBAC) gestionado por Spring Security. El acceso a cada endpoint (URL) está meticulosamente filtrado a nivel de configuración (`SecurityConfiguration.java`):

```java
http.authorizeHttpRequests(auth -> auth
    .requestMatchers("/auth/**").permitAll() // Login público
    // Voluntarios tienen acceso GET global (Solo Lectura)
    .requestMatchers(HttpMethod.GET, "/api/**").hasAnyRole("ADMIN", "EMPLEADO", "VOLUNTARIO")
    // Solo ADMIN y EMPLEADO pueden realizar operaciones de modificación
    .requestMatchers("/api/beneficiarios/**", "/api/tutores/**").hasAnyRole("ADMIN", "EMPLEADO")
    .requestMatchers("/api/usuarios/**").hasRole("ADMIN") // Rutas críticas
    .anyRequest().authenticated()
);
```

* **Administrador (`ROLE_ADMIN`):** Posee control absoluto sobre todo el sistema. Es el único que puede acceder a la gestión interna de Usuarios y crear otros empleados de alto rango.
* **Coordinador/Empleado (`ROLE_EMPLEADO`):** Tiene permisos completos de lectura y escritura (`GET`, `POST`, `PUT`, `DELETE`) en todas las entidades de carácter social (Proyectos, Tutores, Beneficiarios, Informes). Sin embargo, no puede modificar datos sensibles de la propia infraestructura de la ONG (como dar de alta nuevos empleados).
* **Voluntario (`ROLE_VOLUNTARIO`):** Posee permisos globales de lectura (`GET`) para poder consultar el listado de participantes, tutores o proyectos con los que necesita interactuar. No obstante, **tienen denegada la modificación de registros generales**, pudiendo alterar de forma muy controlada únicamente los registros que les atañen (Añadir/quitar beneficiarios en los proyectos y registrar su propio Fichaje).

**Sobre el funcionamiento del JWT y `application.properties`:**
Para la firma criptográfica de los tokens de sesión (JWT), el proyecto requiere una clave semilla. Dicha clave base64 (`security.jwt.secret-key`) se encuentra almacenada de forma estática y en **texto plano** dentro del fichero `application.properties`. Esta decisión de diseño se ha tomado con el único y exclusivo propósito de facilitar el montaje del entorno de desarrollo y pruebas en local de manera inmediata y sin dependencias externas. 
> ⚠️ **Para un despliegue en Producción real**, esta clave deberá borrarse del código y ser proporcionada dinámicamente mediante variables de entorno del servidor o un gestor de secretos especializado (p. ej. AWS Secrets Manager o HashiCorp Vault).

### 4. Gestión Global de Excepciones
Uso de `@RestControllerAdvice` para interceptar errores comunes (como validaciones fallidas o falta de credenciales) y devolver al cliente una estructura JSON estandarizada y limpia.

```java
@RestControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(BadCredentialsException.class)
    public ResponseEntity<String> handleBadCredentials(BadCredentialsException ex) {
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
            .body("{\"error\": \"Usuario o contraseña incorrectos\"}");
    }
}
```

## Instalación y Configuración Local

Siga estos pasos para desplegar el entorno de desarrollo:

### 1. Requisitos previos
* Docker Desktop instalado.
* Java 21 JDK instalado.
* Maven instalado o uso de el wrapper `./mvnw`.

### 2. Despliegue de la Base de Datos
Utilice Docker para levantar una instancia de MariaDB:
```bash
docker run --name mariadb-kasnet -e MYSQL_ROOT_PASSWORD=root -e MYSQL_DATABASE=kasnetsocial -p 3306:3306 -d mariadb:latest
```

### 3. Inicialización de Datos
Los scripts se encuentran en `src/main/resources/bd_schema/`. Ejecutar:
1. `kasnetsocial_schema.sql`: Crea la estructura.
2. `kasnetsocial_data.sql`: Carga 20 registros por tabla y usuarios de prueba.

### 4. Configuración
Asegúrese de configurar `application.properties`:
```properties
spring.datasource.url=jdbc:mariadb://localhost:3306/kasnetsocial
spring.datasource.username=root
spring.datasource.password=root

security.jwt.secret-key=S2FzTmV0U29jaWFsX1NlY3JldF9LZXlfMjAyNl9Gb3JfSldUX1NpZ25pbmdfUHVycG9zZXNfT25seQ==
security.jwt.expiration-time=86400000 
```

### 5. Ejecución
```bash
mvn spring-boot:run
```

## Credenciales de Acceso (Modo Prueba)
Tras inyectar los datos dummy con el script SQL, dispondrá de distintos usuarios preconfigurados, cada uno correspondiente a un nivel del sistema RBAC.

> 🔑 **Contraseña Universal:** La contraseña asignada por defecto a todas las cuentas de prueba es **`password`**. (*Nota: en la base de datos se guarda cifrada mediante BCrypt*).

* **Administrador:** `admin@kasnet.com`
* **Empleado:** `empleado1@kasnet.com` (ó `empleado2@kasnet.com`)
* **Voluntario:** `voluntario1@kasnet.com` (ó `voluntario2@kasnet.com`)

---
*KasNetSocial - Gestión eficiente del impacto social.*