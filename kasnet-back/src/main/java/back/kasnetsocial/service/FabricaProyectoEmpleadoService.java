package back.kasnetsocial.service;

import back.kasnetsocial.dto.ProyectoEmpleadoCreacionDTO;
import back.kasnetsocial.dto.ProyectoEmpleadoDTO;
import back.kasnetsocial.model.ProyectoEmpleado;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
@Service
/**
 * Gestiona las operaciones y logica de negocio para FabricaProyectoEmpleadoService.
 */
public class FabricaProyectoEmpleadoService {

    public ProyectoEmpleadoDTO crearProyectoEmpleadoDTO(ProyectoEmpleado asignacion) {
        if (asignacion == null) return null;

        Integer idProyecto = (asignacion.getProyecto() != null) ? asignacion.getProyecto().getIdProyecto() : null;
        Integer idEmpleado = (asignacion.getEmpleado() != null) ? asignacion.getEmpleado().getIdEmpleado() : null;

        return new ProyectoEmpleadoDTO(
                asignacion.getIdAsignacion(),
                idProyecto,
                idEmpleado,
                asignacion.getRolProyecto(),
                asignacion.getFechaAsignacion()
        );
    }

    public ProyectoEmpleado crearProyectoEmpleadoDesdeDTO(ProyectoEmpleadoCreacionDTO dto) {
        if (dto == null) return null;

        ProyectoEmpleado asignacion = new ProyectoEmpleado();
        asignacion.setRolProyecto(dto.getRolProyecto());
        asignacion.setFechaAsignacion(LocalDate.now());
        return asignacion;
    }
}
