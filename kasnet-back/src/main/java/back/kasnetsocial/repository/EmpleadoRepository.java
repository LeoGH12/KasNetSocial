package back.kasnetsocial.repository;

import back.kasnetsocial.model.Empleado;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EmpleadoRepository extends JpaRepository<Empleado, Integer> {
    Optional<Empleado> findByDni(String dni);
    Optional<Empleado> findByUsuario_IdUsuario(Integer idUsuario);
    List<Empleado> findByEstado(String estado);
}