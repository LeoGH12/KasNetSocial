package back.kasnetsocial.repository;

import back.kasnetsocial.model.ProyectoEmpleado;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProyectoEmpleadoRepository extends JpaRepository<ProyectoEmpleado, Integer> {
    List<ProyectoEmpleado> findByProyecto_IdProyecto(Integer idProyecto);
    List<ProyectoEmpleado> findByEmpleado_IdEmpleado(Integer idEmpleado);
    Optional<ProyectoEmpleado> findByProyecto_IdProyectoAndEmpleado_IdEmpleado(Integer idProyecto, Integer idEmpleado);
}