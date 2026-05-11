package back.kasnetsocial.service;

import back.kasnetsocial.dto.ProyectoBeneficiarioCreacionDTO;
import back.kasnetsocial.dto.ProyectoBeneficiarioDTO;
import back.kasnetsocial.model.ProyectoBeneficiario;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
@Service
/**
 * Gestiona las operaciones y logica de negocio para FabricaProyectoBeneficiarioService.
 */
public class FabricaProyectoBeneficiarioService {

    public ProyectoBeneficiarioDTO crearProyectoBeneficiarioDTO(ProyectoBeneficiario inscripcion) {
        if (inscripcion == null) return null;

        Integer idProyecto = (inscripcion.getProyecto() != null) ? inscripcion.getProyecto().getIdProyecto() : null;
        Integer idBeneficiario = (inscripcion.getBeneficiario() != null) ? inscripcion.getBeneficiario().getIdBeneficiario() : null;

        return new ProyectoBeneficiarioDTO(
                inscripcion.getIdInscripcion(),
                idProyecto,
                idBeneficiario,
                inscripcion.getFechaInscripcion(),
                inscripcion.getEstadoInscripcion(),
                inscripcion.getProgresoMediacion()
        );
    }

    public ProyectoBeneficiario crearProyectoBeneficiarioDesdeDTO(ProyectoBeneficiarioCreacionDTO dto) {
        if (dto == null) return null;

        ProyectoBeneficiario inscripcion = new ProyectoBeneficiario();
        inscripcion.setProgresoMediacion(dto.getProgresoMediacion());
        inscripcion.setEstadoInscripcion(dto.getEstadoInscripcion() != null ? dto.getEstadoInscripcion() : "EN_CURSO");
        inscripcion.setFechaInscripcion(LocalDate.now());
        return inscripcion;
    }
}
