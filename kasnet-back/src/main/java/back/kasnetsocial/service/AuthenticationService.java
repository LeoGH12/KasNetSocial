package back.kasnetsocial.service;

import back.kasnetsocial.dto.LoginUsuarioDTO;
import back.kasnetsocial.dto.RegistroUsuarioDTO;
import back.kasnetsocial.model.Usuario;
import back.kasnetsocial.repository.UsuarioRepository;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

/**
 * Contiene la logica de negocio para la creacion de usuarios y la validacion de sus credenciales.
 */
@Service
public class AuthenticationService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;

    public AuthenticationService(
            UsuarioRepository usuarioRepository,
            AuthenticationManager authenticationManager,
            PasswordEncoder passwordEncoder
    ) {
        this.authenticationManager = authenticationManager;
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public Usuario registrar(RegistroUsuarioDTO input) {
        if (usuarioRepository.findByEmail(input.getEmail()).isPresent()) {
            throw new RuntimeException("El email ya está registrado en el sistema.");
        }

        Usuario usuario = new Usuario();
        usuario.setEmail(input.getEmail());
        usuario.setPassword(passwordEncoder.encode(input.getPassword()));
        return usuarioRepository.save(usuario);
    }

    public Usuario autenticar(LoginUsuarioDTO input) {
        // Valida las credenciales proporcionadas y devuelve el usuario autenticado.
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(input.getEmail(), input.getPassword())
        );
        return (Usuario) authentication.getPrincipal();
    }
}
