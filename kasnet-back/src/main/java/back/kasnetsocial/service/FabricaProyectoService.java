package back.kasnetsocial.service;

import back.kasnetsocial.dto.ProyectoCreacionDTO;
import back.kasnetsocial.dto.ProyectoDTO;
import back.kasnetsocial.model.Proyecto;
import org.springframework.stereotype.Service;
@Service
/**
 * Gestiona las operaciones y logica de negocio para FabricaProyectoService.
 */
public class FabricaProyectoService {

    public ProyectoDTO crearProyectoDTO(Proyecto proyecto) {
        if (proyecto == null) return null;

        return new ProyectoDTO(
                proyecto.getIdProyecto(),
                proyecto.getNombre(),
                proyecto.getDescripcion(),
                proyecto.getFechaInicio(),
                proyecto.getFechaFin(),
                proyecto.getEstado()
        );
    }

    public Proyecto crearProyectoDesdeDTO(ProyectoCreacionDTO dto) {
        if (dto == null) return null;

        Proyecto proyecto = new Proyecto();
        proyecto.setNombre(dto.getNombre());
        proyecto.setDescripcion(dto.getDescripcion());
        proyecto.setFechaInicio(dto.getFechaInicio());
        proyecto.setFechaFin(dto.getFechaFin());
        proyecto.setEstado(dto.getEstado() != null ? dto.getEstado() : "ACTIVO");
        return proyecto;
    }
}
