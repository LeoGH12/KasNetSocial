package back.kasnetsocial.controller;

import back.kasnetsocial.dto.LoginUsuarioDTO;
import back.kasnetsocial.dto.RegistroUsuarioDTO;
import back.kasnetsocial.dto.UsuarioDTO;
import back.kasnetsocial.model.Usuario;
import back.kasnetsocial.repository.EmpleadoRepository;
import back.kasnetsocial.response.LoginRespuesta;
import back.kasnetsocial.service.AuthenticationService;
import back.kasnetsocial.service.FabricaUsuarioService;
import back.kasnetsocial.service.JwtService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

/**
 * Gestiona las peticiones de autenticacion y registro de usuarios en el
 * sistema.
 */
@RequestMapping("/auth")
@RestController
public class AuthenticationController {

    private final JwtService jwtService;
    private final AuthenticationService authenticationService;
    private final FabricaUsuarioService fabricaUsuarioService;
    private final EmpleadoRepository empleadoRepository;

    public AuthenticationController(
            JwtService jwtService,
            AuthenticationService authenticationService,
            FabricaUsuarioService fabricaUsuarioService,
            EmpleadoRepository empleadoRepository) {
        this.jwtService = jwtService;
        this.authenticationService = authenticationService;
        this.fabricaUsuarioService = fabricaUsuarioService;
        this.empleadoRepository = empleadoRepository;
    }

    @PostMapping("/signup")
    public ResponseEntity<UsuarioDTO> registrar(@RequestBody RegistroUsuarioDTO registroUsuarioDTO) {
        Usuario usuarioRegistrado = authenticationService.registrar(registroUsuarioDTO);
        UsuarioDTO dto = fabricaUsuarioService.crearUsuarioDTO(usuarioRegistrado);
        return new ResponseEntity<>(dto, HttpStatus.CREATED);
    }

    @PostMapping("/login")
    public ResponseEntity<LoginRespuesta> autenticar(@RequestBody LoginUsuarioDTO loginUsuarioDTO) {
        Usuario usuarioAutenticado = authenticationService.autenticar(loginUsuarioDTO);

        // Incorpora el identificador del empleado al token si el usuario tiene un
        // perfil de empleado vinculado.
        Map<String, Object> extraClaims = new HashMap<>();
        empleadoRepository.findByUsuario_IdUsuario(usuarioAutenticado.getIdUsuario())
                .ifPresent(emp -> extraClaims.put("id_empleado", emp.getIdEmpleado()));

        String jwtToken = jwtService.generateToken(usuarioAutenticado, extraClaims);
        LoginRespuesta loginRespuesta = new LoginRespuesta(jwtToken, jwtService.getExpirationTime());
        return ResponseEntity.ok(loginRespuesta);
    }
}
