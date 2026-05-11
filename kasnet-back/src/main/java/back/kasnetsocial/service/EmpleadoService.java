package back.kasnetsocial.service;

import back.kasnetsocial.dto.EmpleadoCreacionDTO;
import back.kasnetsocial.dto.EmpleadoDTO;
import back.kasnetsocial.model.Empleado;
import back.kasnetsocial.model.Usuario;
import back.kasnetsocial.repository.EmpleadoRepository;
import back.kasnetsocial.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;
@Service
/**
 * Gestiona las operaciones y logica de negocio para EmpleadoService.
 */
public class EmpleadoService {

    @Autowired
    private EmpleadoRepository empleadoRepository;

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private FabricaEmpleadoService fabricaEmpleadoService;

    public List<EmpleadoDTO> obtenerTodos() {
        return empleadoRepository.findAll().stream()
                .map(fabricaEmpleadoService::crearEmpleadoDTO)
                .collect(Collectors.toList());
    }

    public EmpleadoDTO obtenerPorId(Integer id) {
        Empleado empleado = empleadoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Empleado no encontrado con ID: " + id));
        return fabricaEmpleadoService.crearEmpleadoDTO(empleado);
    }

    public EmpleadoDTO crearEmpleado(EmpleadoCreacionDTO dto) {
        if (empleadoRepository.findByDni(dto.getDni()).isPresent()) {
            throw new RuntimeException("Ya existe un empleado registrado con este DNI.");
        }

        Empleado nuevoEmpleado = fabricaEmpleadoService.crearEmpleadoDesdeDTO(dto);
        if (dto.getIdUsuario() != null) {
            Usuario usuario = usuarioRepository.findById(dto.getIdUsuario())
                    .orElseThrow(() -> new RuntimeException("El ID de usuario proporcionado no existe en la base de datos."));

            if (empleadoRepository.findByUsuario_IdUsuario(dto.getIdUsuario()).isPresent()) {
                throw new RuntimeException("El usuario indicado ya está asignado a la ficha de otro empleado.");
            }

            nuevoEmpleado.setUsuario(usuario);
        }

        Empleado empleadoGuardado = empleadoRepository.save(nuevoEmpleado);
        return fabricaEmpleadoService.crearEmpleadoDTO(empleadoGuardado);
    }

    public EmpleadoDTO actualizarEmpleado(Integer id, EmpleadoCreacionDTO dto) {
        Empleado empleado = empleadoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Empleado no encontrado con ID: " + id));
        if (dto.getDni() != null && !dto.getDni().equals(empleado.getDni())) {
            empleadoRepository.findByDni(dto.getDni()).ifPresent(otro -> {
                if (!otro.getIdEmpleado().equals(id)) {
                    throw new RuntimeException("Ya existe un empleado registrado con este DNI.");
                }
            });
        }

        empleado.setDni(dto.getDni());
        empleado.setNombre(dto.getNombre());
        empleado.setApellidos(dto.getApellidos());
        empleado.setTelefono(dto.getTelefono());
        empleado.setEmailPersonal(dto.getEmailPersonal());
        if (dto.getTipoPersonal() != null) {
            empleado.setTipoPersonal(dto.getTipoPersonal());
        }
        empleado.setFechaContratacion(dto.getFechaContratacion());
        if (dto.getEstado() != null && !dto.getEstado().isBlank()) {
            empleado.setEstado(dto.getEstado());
        }
        if (dto.getIdUsuario() != null) {
            Integer usuarioActual = empleado.getUsuario() != null ? empleado.getUsuario().getIdUsuario() : null;
            if (!dto.getIdUsuario().equals(usuarioActual)) {
                Usuario usuario = usuarioRepository.findById(dto.getIdUsuario())
                        .orElseThrow(() -> new RuntimeException("El ID de usuario proporcionado no existe en la base de datos."));
                empleadoRepository.findByUsuario_IdUsuario(dto.getIdUsuario()).ifPresent(otro -> {
                    if (!otro.getIdEmpleado().equals(id)) {
                        throw new RuntimeException("El usuario indicado ya está asignado a la ficha de otro empleado.");
                    }
                });
                empleado.setUsuario(usuario);
            }
        } else {
            empleado.setUsuario(null);
        }

        Empleado guardado = empleadoRepository.save(empleado);
        return fabricaEmpleadoService.crearEmpleadoDTO(guardado);
    }

    public void eliminarEmpleado(Integer id) {
        if (!empleadoRepository.existsById(id)) {
            throw new RuntimeException("Empleado no encontrado");
        }
        empleadoRepository.deleteById(id);
    }
}
