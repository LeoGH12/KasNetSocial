package back.kasnetsocial.repository;

import back.kasnetsocial.model.Beneficiario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BeneficiarioRepository extends JpaRepository<Beneficiario, Integer> {
    Optional<Beneficiario> findByDni(String dni);
    List<Beneficiario> findByTutor_IdTutor(Integer idTutor);
    List<Beneficiario> findByEstado(String estado);
}