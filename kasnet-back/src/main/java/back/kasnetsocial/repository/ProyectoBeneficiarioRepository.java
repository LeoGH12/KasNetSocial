package back.kasnetsocial.repository;

import back.kasnetsocial.model.ProyectoBeneficiario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProyectoBeneficiarioRepository extends JpaRepository<ProyectoBeneficiario, Integer> {
    List<ProyectoBeneficiario> findByProyecto_IdProyecto(Integer idProyecto);
    List<ProyectoBeneficiario> findByBeneficiario_IdBeneficiario(Integer idBeneficiario);
    Optional<ProyectoBeneficiario> findByProyecto_IdProyectoAndBeneficiario_IdBeneficiario(Integer idProyecto, Integer idBeneficiario);
    long countByProyecto_IdProyecto(Integer idProyecto);
    long countByProyecto_IdProyectoAndEstadoInscripcion(Integer idProyecto, String estado);
}