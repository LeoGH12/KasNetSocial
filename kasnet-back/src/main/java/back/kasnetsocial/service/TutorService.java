package back.kasnetsocial.service;

import back.kasnetsocial.dto.TutorCreacionDTO;
import back.kasnetsocial.dto.TutorDTO;
import back.kasnetsocial.model.Tutor;
import back.kasnetsocial.repository.TutorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;
@Service
/**
 * Gestiona las operaciones y logica de negocio para TutorService.
 */
public class TutorService {

    @Autowired
    private TutorRepository tutorRepository;

    @Autowired
    private FabricaTutorService fabricaTutorService;

    public List<TutorDTO> obtenerTodos() {
        return tutorRepository.findAll().stream()
                .map(fabricaTutorService::crearTutorDTO)
                .collect(Collectors.toList());
    }

    public TutorDTO obtenerPorId(Integer id) {
        Tutor tutor = tutorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Tutor no encontrado con ID: " + id));
        return fabricaTutorService.crearTutorDTO(tutor);
    }

    public TutorDTO crearTutor(TutorCreacionDTO dto) {
        if (dto.getDni() != null && !dto.getDni().isBlank()
                && tutorRepository.findByDni(dto.getDni()).isPresent()) {
            throw new RuntimeException("Ya existe un tutor registrado con este DNI.");
        }

        Tutor nuevoTutor = fabricaTutorService.crearTutorDesdeDTO(dto);
        Tutor tutorGuardado = tutorRepository.save(nuevoTutor);
        return fabricaTutorService.crearTutorDTO(tutorGuardado);
    }

    public TutorDTO actualizarTutor(Integer id, TutorCreacionDTO dto) {
        Tutor tutor = tutorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Tutor no encontrado con ID: " + id));

        if (dto.getDni() != null && !dto.getDni().isBlank()
                && !dto.getDni().equals(tutor.getDni())) {
            tutorRepository.findByDni(dto.getDni()).ifPresent(otro -> {
                if (!otro.getIdTutor().equals(id)) {
                    throw new RuntimeException("Ya existe un tutor registrado con este DNI.");
                }
            });
        }

        tutor.setDni(dto.getDni());
        tutor.setNombre(dto.getNombre());
        tutor.setApellidos(dto.getApellidos());
        tutor.setTelefono(dto.getTelefono());
        tutor.setEmail(dto.getEmail());

        Tutor guardado = tutorRepository.save(tutor);
        return fabricaTutorService.crearTutorDTO(guardado);
    }

    public void eliminarTutor(Integer id) {
        if (!tutorRepository.existsById(id)) {
            throw new RuntimeException("Tutor no encontrado");
        }
        tutorRepository.deleteById(id);
    }
}
