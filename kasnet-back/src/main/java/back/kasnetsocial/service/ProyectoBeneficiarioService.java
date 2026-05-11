package back.kasnetsocial.service;

import back.kasnetsocial.dto.ProyectoBeneficiarioCreacionDTO;
import back.kasnetsocial.dto.ProyectoBeneficiarioDTO;
import back.kasnetsocial.model.Beneficiario;
import back.kasnetsocial.model.Proyecto;
import back.kasnetsocial.model.ProyectoBeneficiario;
import back.kasnetsocial.repository.BeneficiarioRepository;
import back.kasnetsocial.repository.ProyectoBeneficiarioRepository;
import back.kasnetsocial.repository.ProyectoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
/**
 * Gestiona las operaciones y logica de negocio para
 * ProyectoBeneficiarioService.
 */
public class ProyectoBeneficiarioService {

    @Autowired
    private ProyectoBeneficiarioRepository proyectoBeneficiarioRepository;

    @Autowired
    private ProyectoRepository proyectoRepository;

    @Autowired
    private BeneficiarioRepository beneficiarioRepository;

    @Autowired
    private FabricaProyectoBeneficiarioService fabricaProyectoBeneficiarioService;

    public List<ProyectoBeneficiarioDTO> obtenerTodas() {
        return proyectoBeneficiarioRepository.findAll().stream()
                .map(fabricaProyectoBeneficiarioService::crearProyectoBeneficiarioDTO)
                .collect(Collectors.toList());
    }

    public ProyectoBeneficiarioDTO obtenerPorId(Integer id) {
        ProyectoBeneficiario inscripcion = proyectoBeneficiarioRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Inscripción no encontrada con ID: " + id));
        return fabricaProyectoBeneficiarioService.crearProyectoBeneficiarioDTO(inscripcion);
    }

    public List<ProyectoBeneficiarioDTO> obtenerPorProyecto(Integer idProyecto) {
        return proyectoBeneficiarioRepository.findByProyecto_IdProyecto(idProyecto).stream()
                .map(fabricaProyectoBeneficiarioService::crearProyectoBeneficiarioDTO)
                .collect(Collectors.toList());
    }

    public List<ProyectoBeneficiarioDTO> obtenerPorBeneficiario(Integer idBeneficiario) {
        return proyectoBeneficiarioRepository.findByBeneficiario_IdBeneficiario(idBeneficiario).stream()
                .map(fabricaProyectoBeneficiarioService::crearProyectoBeneficiarioDTO)
                .collect(Collectors.toList());
    }

    public ProyectoBeneficiarioDTO crearInscripcion(ProyectoBeneficiarioCreacionDTO dto) {
        if (proyectoBeneficiarioRepository
                .findByProyecto_IdProyectoAndBeneficiario_IdBeneficiario(dto.getIdProyecto(), dto.getIdBeneficiario())
                .isPresent()) {
            throw new RuntimeException("El beneficiario ya se encuentra inscrito en este proyecto.");
        }

        Proyecto proyecto = proyectoRepository.findById(dto.getIdProyecto())
                .orElseThrow(() -> new RuntimeException("El proyecto indicado no existe."));

        Beneficiario beneficiario = beneficiarioRepository.findById(dto.getIdBeneficiario())
                .orElseThrow(() -> new RuntimeException("El beneficiario indicado no existe."));

        ProyectoBeneficiario nuevaInscripcion = fabricaProyectoBeneficiarioService
                .crearProyectoBeneficiarioDesdeDTO(dto);
        nuevaInscripcion.setProyecto(proyecto);
        nuevaInscripcion.setBeneficiario(beneficiario);

        ProyectoBeneficiario inscripcionGuardada = proyectoBeneficiarioRepository.save(nuevaInscripcion);
        return fabricaProyectoBeneficiarioService.crearProyectoBeneficiarioDTO(inscripcionGuardada);
    }

    public void eliminarInscripcion(Integer id) {
        if (!proyectoBeneficiarioRepository.existsById(id)) {
            throw new RuntimeException("Inscripción no encontrada");
        }
        proyectoBeneficiarioRepository.deleteById(id);
    }

    public ProyectoBeneficiarioDTO actualizarProgresoMediacion(Integer id, String progresoMediacion) {
        ProyectoBeneficiario inscripcion = proyectoBeneficiarioRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Inscripción no encontrada con ID: " + id));
        inscripcion.setProgresoMediacion(progresoMediacion);
        ProyectoBeneficiario guardada = proyectoBeneficiarioRepository.save(inscripcion);
        return fabricaProyectoBeneficiarioService.crearProyectoBeneficiarioDTO(guardada);
    }
}
