package back.kasnetsocial.repository;

import back.kasnetsocial.model.Fichaje;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface FichajeRepository extends JpaRepository<Fichaje, Integer> {
    List<Fichaje> findByEmpleado_IdEmpleado(Integer idEmpleado);
    List<Fichaje> findByFechaBetweenAndHoraSalidaIsNotNull(LocalDate inicio, LocalDate fin);
    Optional<Fichaje> findFirstByEmpleado_IdEmpleadoAndHoraSalidaIsNullOrderByFechaDescHoraEntradaDesc(Integer idEmpleado);
}