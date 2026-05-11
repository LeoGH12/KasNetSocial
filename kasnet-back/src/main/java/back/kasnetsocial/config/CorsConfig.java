package back.kasnetsocial.config; //

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.CorsFilter;

import java.util.Arrays;
import java.util.List;

@Configuration
public class CorsConfig {

    @Bean
    public CorsFilter corsFilter() {
        CorsConfiguration config = new CorsConfiguration();

        // 1. ¿A quién dejamos pasar? (A nuestro Angular en el puerto 4200)
        config.setAllowedOrigins(List.of("http://localhost:4200"));

        // 2. ¿Qué métodos puede usar? (GET para leer, POST para login/crear, etc.)
        config.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS"));

        // 3. ¿Qué cabeceras permitimos? (Crucial para que pueda enviar y recibir el Token JWT)
        config.setAllowedHeaders(Arrays.asList("Authorization", "Content-Type"));

        // 4. Permitir el envío de credenciales/tokens
        config.setAllowCredentials(true);

        // 5. Aplicamos esta regla a TODAS las rutas de nuestra API (/**)
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);

        return new CorsFilter(source);
    }
}