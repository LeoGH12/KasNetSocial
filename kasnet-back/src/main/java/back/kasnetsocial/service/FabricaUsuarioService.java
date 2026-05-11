package back.kasnetsocial.service;

import back.kasnetsocial.dto.UsuarioCreacionDTO;
import back.kasnetsocial.dto.UsuarioDTO;
import back.kasnetsocial.model.Usuario;
import org.springframework.stereotype.Service;

/**
 * Facilita la transformacion de datos entre la entidad Usuario y los objetos de transferencia de datos.
 */
@Service
public class FabricaUsuarioService {

    public UsuarioDTO crearUsuarioDTO(Usuario usuario) {
        if (usuario == null) return null;

        return new UsuarioDTO(
                usuario.getIdUsuario(),
                usuario.getEmail(),
                usuario.getRol(),
                usuario.getFechaCreacion()
        );
    }

    public Usuario crearUsuarioDesdeDTO(UsuarioCreacionDTO dto) {
        if (dto == null) return null;

        Usuario usuario = new Usuario();
        usuario.setEmail(dto.getEmail());
        usuario.setPassword(dto.getPassword());

        // Asigna el rol proporcionado o mantiene el valor por defecto si no se especifica.
        if (dto.getRol() != null && !dto.getRol().isBlank()) {
            usuario.setRol(dto.getRol());
        }

        return usuario;
    }
}
