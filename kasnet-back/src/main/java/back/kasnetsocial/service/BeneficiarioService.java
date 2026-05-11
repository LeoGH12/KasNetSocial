package back.kasnetsocial.service;

import back.kasnetsocial.dto.BeneficiarioCreacionDTO;
import back.kasnetsocial.dto.BeneficiarioDTO;
import back.kasnetsocial.model.Beneficiario;
import back.kasnetsocial.model.Tutor;
import back.kasnetsocial.repository.BeneficiarioRepository;
import back.kasnetsocial.repository.TutorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Proporciona las operaciones de negocio relacionadas con la gestion y vinculacion de beneficiarios y tutores.
 */
@Service
public class BeneficiarioService {

    @Autowired
    private BeneficiarioRepository beneficiarioRepository;

    @Autowired
    private TutorRepository tutorRepository;

    @Autowired
    private FabricaBeneficiarioService fabricaBeneficiarioService;

    public List<BeneficiarioDTO> obtenerTodos() {
        return beneficiarioRepository.findAll().stream()
                .map(fabricaBeneficiarioService::crearBeneficiarioDTO)
                .collect(Collectors.toList());
    }

    public BeneficiarioDTO obtenerPorId(Integer id) {
        Beneficiario beneficiario = beneficiarioRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Beneficiario no encontrado con ID: " + id));
        return fabricaBeneficiarioService.crearBeneficiarioDTO(beneficiario);
    }

    public List<BeneficiarioDTO> obtenerPorTutor(Integer idTutor) {
        return beneficiarioRepository.findByTutor_IdTutor(idTutor).stream()
                .map(fabricaBeneficiarioService::crearBeneficiarioDTO)
                .collect(Collectors.toList());
    }

    public BeneficiarioDTO crearBeneficiario(BeneficiarioCreacionDTO dto) {
        if (dto.getDni() != null && !dto.getDni().isBlank()
                && beneficiarioRepository.findByDni(dto.getDni()).isPresent()) {
            throw new RuntimeException("Ya existe un beneficiario registrado con este DNI.");
        }

        Beneficiario nuevoBeneficiario = fabricaBeneficiarioService.crearBeneficiarioDesdeDTO(dto);

        if (dto.getIdTutor() != null) {
            Tutor tutor = tutorRepository.findById(dto.getIdTutor())
                    .orElseThrow(() -> new RuntimeException("El ID de tutor proporcionado no existe en la base de datos."));
            nuevoBeneficiario.setTutor(tutor);
        }

        Beneficiario beneficiarioGuardado = beneficiarioRepository.save(nuevoBeneficiario);
        return fabricaBeneficiarioService.crearBeneficiarioDTO(beneficiarioGuardado);
    }

    public BeneficiarioDTO actualizarBeneficiario(Integer id, BeneficiarioCreacionDTO dto) {
        Beneficiario beneficiario = beneficiarioRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Beneficiario no encontrado con ID: " + id));

        // Verifica que el nuevo DNI no este asignado previamente a otro beneficiario en el sistema.
        if (dto.getDni() != null && !dto.getDni().isBlank()
                && !dto.getDni().equals(beneficiario.getDni())) {
            beneficiarioRepository.findByDni(dto.getDni()).ifPresent(otro -> {
                if (!otro.getIdBeneficiario().equals(id)) {
                    throw new RuntimeException("Ya existe un beneficiario registrado con este DNI.");
                }
            });
        }

        beneficiario.setDni(dto.getDni());
        beneficiario.setNombre(dto.getNombre());
        beneficiario.setApellidos(dto.getApellidos());
        beneficiario.setFechaNacimiento(dto.getFechaNacimiento());
        beneficiario.setTelefono(dto.getTelefono());
        beneficiario.setEmail(dto.getEmail());
        beneficiario.setDireccion(dto.getDireccion());
        if (dto.getSituacionLaboral() != null) {
            beneficiario.setSituacionLaboral(dto.getSituacionLaboral());
        }
        if (dto.getEstado() != null && !dto.getEstado().isBlank()) {
            beneficiario.setEstado(dto.getEstado());
        }
        beneficiario.setFechaBaja(dto.getFechaBaja());
        beneficiario.setMotivoBaja(dto.getMotivoBaja());

        // Actualiza la relacion con el tutor del beneficiario.
        if (dto.getIdTutor() != null) {
            Tutor tutor = tutorRepository.findById(dto.getIdTutor())
                    .orElseThrow(() -> new RuntimeException("El ID de tutor proporcionado no existe en la base de datos."));
            beneficiario.setTutor(tutor);
        } else {
            beneficiario.setTutor(null);
        }

        Beneficiario guardado = beneficiarioRepository.save(beneficiario);
        return fabricaBeneficiarioService.crearBeneficiarioDTO(guardado);
    }

    public void eliminarBeneficiario(Integer id) {
        if (!beneficiarioRepository.existsById(id)) {
            throw new RuntimeException("Beneficiario no encontrado");
        }
        beneficiarioRepository.deleteById(id);
    }
}
