package back.kasnetsocial.service;

import back.kasnetsocial.dto.EmpleadoCreacionDTO;
import back.kasnetsocial.dto.EmpleadoDTO;
import back.kasnetsocial.model.Empleado;
import org.springframework.stereotype.Service;
@Service
/**
 * Gestiona las operaciones y logica de negocio para FabricaEmpleadoService.
 */
public class FabricaEmpleadoService {

    public EmpleadoDTO crearEmpleadoDTO(Empleado empleado) {
        if (empleado == null) return null;

        Integer idUsuarioVinculado = (empleado.getUsuario() != null)
                ? empleado.getUsuario().getIdUsuario()
                : null;

        return new EmpleadoDTO(
                empleado.getIdEmpleado(),
                idUsuarioVinculado,
                empleado.getDni(),
                empleado.getNombre(),
                empleado.getApellidos(),
                empleado.getTelefono(),
                empleado.getEmailPersonal(),
                empleado.getTipoPersonal(),
                empleado.getFechaContratacion(),
                empleado.getEstado()
        );
    }

    public Empleado crearEmpleadoDesdeDTO(EmpleadoCreacionDTO dto) {
        if (dto == null) return null;

        Empleado empleado = new Empleado();
        empleado.setDni(dto.getDni());
        empleado.setNombre(dto.getNombre());
        empleado.setApellidos(dto.getApellidos());
        empleado.setTelefono(dto.getTelefono());
        empleado.setEmailPersonal(dto.getEmailPersonal());
        empleado.setTipoPersonal(dto.getTipoPersonal());
        empleado.setFechaContratacion(dto.getFechaContratacion());
        empleado.setEstado(dto.getEstado());
        return empleado;
    }
}
