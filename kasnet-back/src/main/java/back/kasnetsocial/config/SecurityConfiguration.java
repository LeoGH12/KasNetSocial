package back.kasnetsocial.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.security.config.Customizer;

import java.util.List;

/**
 * Configuracion de seguridad, filtros y reglas de acceso CORS de la aplicacion.
 */
@Configuration
@EnableWebSecurity
public class SecurityConfiguration {

    private final AuthenticationProvider authenticationProvider;
    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    public SecurityConfiguration(
            JwtAuthenticationFilter jwtAuthenticationFilter,
            AuthenticationProvider authenticationProvider) {
        this.authenticationProvider = authenticationProvider;
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .cors(Customizer.withDefaults())
                .csrf(csrf -> csrf.disable())
                .authorizeHttpRequests(auth -> auth
                        // 1. Accesos publicos
                        .requestMatchers("/auth/**").permitAll()

                        // 2. Accesos de Lectura (GET) generales para todos los roles (Admin, Empleado,
                        // Voluntario)
                        .requestMatchers(HttpMethod.GET, "/api/beneficiarios/**")
                        .hasAnyAuthority("ROLE_ADMIN", "ROLE_EMPLEADO", "ROLE_VOLUNTARIO")
                        .requestMatchers(HttpMethod.GET, "/api/tutores/**")
                        .hasAnyAuthority("ROLE_ADMIN", "ROLE_EMPLEADO", "ROLE_VOLUNTARIO")
                        .requestMatchers(HttpMethod.GET, "/api/proyectos/**")
                        .hasAnyAuthority("ROLE_ADMIN", "ROLE_EMPLEADO", "ROLE_VOLUNTARIO")
                        .requestMatchers(HttpMethod.GET, "/api/empleados/**")
                        .hasAnyAuthority("ROLE_ADMIN", "ROLE_EMPLEADO", "ROLE_VOLUNTARIO")
                        .requestMatchers(HttpMethod.GET, "/api/proyectos-empleados/**")
                        .hasAnyAuthority("ROLE_ADMIN", "ROLE_EMPLEADO", "ROLE_VOLUNTARIO")
                        .requestMatchers(HttpMethod.GET, "/api/proyectos-beneficiarios/**")
                        .hasAnyAuthority("ROLE_ADMIN", "ROLE_EMPLEADO", "ROLE_VOLUNTARIO")
                        .requestMatchers(HttpMethod.GET, "/api/fichajes/**")
                        .hasAnyAuthority("ROLE_ADMIN", "ROLE_EMPLEADO", "ROLE_VOLUNTARIO")

                        // 3. Modificaciones permitidas para VOLUNTARIOS (y superiores)
                        .requestMatchers("/api/proyectos-beneficiarios/**")
                        .hasAnyAuthority("ROLE_ADMIN", "ROLE_EMPLEADO", "ROLE_VOLUNTARIO")
                        .requestMatchers("/api/fichajes/**")
                        .hasAnyAuthority("ROLE_ADMIN", "ROLE_EMPLEADO", "ROLE_VOLUNTARIO")

                        // 4. Modificaciones exclusivas de EMPLEADOS (y superiores) y Reportes
                        .requestMatchers("/api/beneficiarios/**").hasAnyAuthority("ROLE_ADMIN", "ROLE_EMPLEADO")
                        .requestMatchers("/api/tutores/**").hasAnyAuthority("ROLE_ADMIN", "ROLE_EMPLEADO")
                        .requestMatchers("/api/proyectos/**").hasAnyAuthority("ROLE_ADMIN", "ROLE_EMPLEADO")
                        .requestMatchers("/api/proyectos-empleados/**").hasAnyAuthority("ROLE_ADMIN", "ROLE_EMPLEADO")
                        .requestMatchers("/api/reportes/**").hasAnyAuthority("ROLE_ADMIN", "ROLE_EMPLEADO")

                        // 5. Modificaciones y accesos exclusivos de ADMIN
                        .requestMatchers("/api/empleados/**").hasAuthority("ROLE_ADMIN")
                        .requestMatchers("/api/usuarios/**").hasAuthority("ROLE_ADMIN")

                        .anyRequest().authenticated())
                .sessionManagement(session -> session
                        .sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authenticationProvider(authenticationProvider)
                .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    // Configuracion CORS para la comunicacion con el cliente frontend.
    @Bean
    CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOrigins(List.of("http://localhost:8005"));

        configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));
        configuration.setAllowedHeaders(List.of("Authorization", "Content-Type"));

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }
}