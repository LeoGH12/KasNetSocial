package back.kasnetsocial.service;

import back.kasnetsocial.dto.UsuarioCreacionDTO;
import back.kasnetsocial.dto.UsuarioDTO;
import back.kasnetsocial.model.Usuario;
import back.kasnetsocial.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;
@Service
/**
 * Gestiona las operaciones y logica de negocio para UsuarioService.
 */
public class UsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private FabricaUsuarioService fabricaUsuarioService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public List<UsuarioDTO> obtenerTodos() {
        return usuarioRepository.findAll().stream()
                .map(fabricaUsuarioService::crearUsuarioDTO)
                .collect(Collectors.toList());
    }

    public UsuarioDTO obtenerPorId(Integer id) {
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado con ID: " + id));
        return fabricaUsuarioService.crearUsuarioDTO(usuario);
    }

    public UsuarioDTO crearUsuario(UsuarioCreacionDTO dto) {
        if (usuarioRepository.findByEmail(dto.getEmail()).isPresent()) {
            throw new RuntimeException("El email ya está registrado en el sistema.");
        }

        Usuario nuevoUsuario = fabricaUsuarioService.crearUsuarioDesdeDTO(dto);
        nuevoUsuario.setPassword(passwordEncoder.encode(dto.getPassword()));
        Usuario usuarioGuardado = usuarioRepository.save(nuevoUsuario);

        return fabricaUsuarioService.crearUsuarioDTO(usuarioGuardado);
    }

    public UsuarioDTO actualizarUsuario(Integer id, UsuarioCreacionDTO dto) {
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado con ID: " + id));
        if (dto.getEmail() != null && !dto.getEmail().equals(usuario.getEmail())) {
            usuarioRepository.findByEmail(dto.getEmail()).ifPresent(otro -> {
                if (!otro.getIdUsuario().equals(id)) {
                    throw new RuntimeException("El email ya está registrado en el sistema.");
                }
            });
            usuario.setEmail(dto.getEmail());
        }

        if (dto.getRol() != null && !dto.getRol().isBlank()) {
            usuario.setRol(dto.getRol());
        }
        if (dto.getPassword() != null && !dto.getPassword().isBlank()) {
            usuario.setPassword(passwordEncoder.encode(dto.getPassword()));
        }

        Usuario guardado = usuarioRepository.save(usuario);
        return fabricaUsuarioService.crearUsuarioDTO(guardado);
    }

    public void eliminarUsuario(Integer id) {
        if (!usuarioRepository.existsById(id)) {
            throw new RuntimeException("Usuario no encontrado");
        }
        usuarioRepository.deleteById(id);
    }
}
