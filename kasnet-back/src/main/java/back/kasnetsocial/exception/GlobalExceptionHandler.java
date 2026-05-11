package back.kasnetsocial.exception;

import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.security.SignatureException;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ProblemDetail;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.AccountStatusException;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

/**
 * Manejador global de excepciones para las peticiones REST.
 */
@RestControllerAdvice
public class GlobalExceptionHandler {

    // Atrapa cualquier error interno no contemplado devolviendo un formato estandarizado.
    @ExceptionHandler(Exception.class)
    public ProblemDetail handleSecurityException(Exception exception) {
        ProblemDetail errorDetail = null;

        exception.printStackTrace();

        // Captura errores de credenciales invalidas.
        if (exception instanceof BadCredentialsException) {
            errorDetail = ProblemDetail.forStatusAndDetail(HttpStatusCode.valueOf(401), exception.getMessage());
            errorDetail.setProperty("descripcion", "El email o la contraseña son incorrectos");
            return errorDetail;
        }

        // Captura cuentas bloqueadas o inactivas.
        if (exception instanceof AccountStatusException) {
            errorDetail = ProblemDetail.forStatusAndDetail(HttpStatusCode.valueOf(403), exception.getMessage());
            errorDetail.setProperty("descripcion", "La cuenta de usuario está bloqueada o inactiva");
        }

        // Maneja errores de autorizacion insuficiente o falta de permisos.
        if (exception instanceof AccessDeniedException) {
            errorDetail = ProblemDetail.forStatusAndDetail(HttpStatusCode.valueOf(403), exception.getMessage());
            errorDetail.setProperty("descripcion", "No tienes permisos suficientes para acceder a este recurso");
        }

        // Intercepta firmas de token JWT comprometidas o alteradas.
        if (exception instanceof SignatureException) {
            errorDetail = ProblemDetail.forStatusAndDetail(HttpStatusCode.valueOf(403), exception.getMessage());
            errorDetail.setProperty("descripcion", "La firma del token JWT no es válida (Token manipulado)");
        }

        // Captura tokens JWT cuyo tiempo de validez ha expirado.
        if (exception instanceof ExpiredJwtException) {
            errorDetail = ProblemDetail.forStatusAndDetail(HttpStatusCode.valueOf(403), exception.getMessage());
            errorDetail.setProperty("descripcion", "El token JWT ha caducado. Por favor, vuelve a iniciar sesión");
        }

        // Captura cualquier otro error interno no contemplado devolviendo un formato estandarizado.
        if (errorDetail == null) {
            errorDetail = ProblemDetail.forStatusAndDetail(HttpStatusCode.valueOf(500), exception.getMessage());
            errorDetail.setProperty("descripcion", "Error interno del servidor desconocido");
        }

        return errorDetail;
    }
}