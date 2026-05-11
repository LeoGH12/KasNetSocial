package back.kasnetsocial.service;

import back.kasnetsocial.dto.BeneficiarioCreacionDTO;
import back.kasnetsocial.dto.BeneficiarioDTO;
import back.kasnetsocial.model.Beneficiario;
import org.springframework.stereotype.Service;

/**
 * Convierte la entidad Beneficiario a su representacion DTO y viceversa.
 */
@Service
public class FabricaBeneficiarioService {

    public BeneficiarioDTO crearBeneficiarioDTO(Beneficiario beneficiario) {
        if (beneficiario == null) return null;

        Integer idTutorVinculado = (beneficiario.getTutor() != null)
                ? beneficiario.getTutor().getIdTutor()
                : null;

        return new BeneficiarioDTO(
                beneficiario.getIdBeneficiario(),
                idTutorVinculado,
                beneficiario.getDni(),
                beneficiario.getNombre(),
                beneficiario.getApellidos(),
                beneficiario.getFechaNacimiento(),
                beneficiario.getTelefono(),
                beneficiario.getEmail(),
                beneficiario.getDireccion(),
                beneficiario.getSituacionLaboral(),
                beneficiario.getEstado(),
                beneficiario.getFechaBaja(),
                beneficiario.getMotivoBaja()
        );
    }

    public Beneficiario crearBeneficiarioDesdeDTO(BeneficiarioCreacionDTO dto) {
        if (dto == null) return null;

        Beneficiario beneficiario = new Beneficiario();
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

        // Establece el estado inicial del beneficiario como activo.
        beneficiario.setEstado("ACTIVO");
        return beneficiario;
    }
}
