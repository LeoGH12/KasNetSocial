package back.kasnetsocial.service;

import back.kasnetsocial.dto.TutorCreacionDTO;
import back.kasnetsocial.dto.TutorDTO;
import back.kasnetsocial.model.Tutor;
import org.springframework.stereotype.Service;
@Service
/**
 * Gestiona las operaciones y logica de negocio para FabricaTutorService.
 */
public class FabricaTutorService {

    public TutorDTO crearTutorDTO(Tutor tutor) {
        if (tutor == null) return null;

        return new TutorDTO(
                tutor.getIdTutor(),
                tutor.getDni(),
                tutor.getNombre(),
                tutor.getApellidos(),
                tutor.getTelefono(),
                tutor.getEmail()
        );
    }

    public Tutor crearTutorDesdeDTO(TutorCreacionDTO dto) {
        if (dto == null) return null;

        Tutor tutor = new Tutor();
        tutor.setDni(dto.getDni());
        tutor.setNombre(dto.getNombre());
        tutor.setApellidos(dto.getApellidos());
        tutor.setTelefono(dto.getTelefono());
        tutor.setEmail(dto.getEmail());
        return tutor;
    }
}
