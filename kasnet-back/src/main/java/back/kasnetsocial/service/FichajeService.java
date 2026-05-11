package back.kasnetsocial.service;

import back.kasnetsocial.dto.FichajeCreacionDTO;
import back.kasnetsocial.dto.FichajeDTO;
import back.kasnetsocial.model.Empleado;
import back.kasnetsocial.model.Fichaje;
import back.kasnetsocial.repository.EmpleadoRepository;
import back.kasnetsocial.repository.FichajeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
@Service
/**
 * Gestiona las operaciones y logica de negocio para FichajeService.
 */
public class FichajeService {

    @Autowired
    private FichajeRepository fichajeRepository;

    @Autowired
    private EmpleadoRepository empleadoRepository;

    @Autowired
    private FabricaFichajeService fabricaFichajeService;

    public List<FichajeDTO> obtenerTodos() {
        return fichajeRepository.findAll().stream()
                .map(fabricaFichajeService::crearFichajeDTO)
                .collect(Collectors.toList());
    }

    public FichajeDTO obtenerPorId(Integer id) {
        Fichaje fichaje = fichajeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Fichaje no encontrado con ID: " + id));
        return fabricaFichajeService.crearFichajeDTO(fichaje);
    }

    public List<FichajeDTO> obtenerPorEmpleado(Integer idEmpleado) {
        return fichajeRepository.findByEmpleado_IdEmpleado(idEmpleado).stream()
                .map(fabricaFichajeService::crearFichajeDTO)
                .collect(Collectors.toList());
    }

    public FichajeDTO crearFichaje(FichajeCreacionDTO dto) {
        Fichaje nuevoFichaje = fabricaFichajeService.crearFichajeDesdeDTO(dto);
        Empleado empleado = empleadoRepository.findById(dto.getIdEmpleado())
                .orElseThrow(() -> new RuntimeException("El empleado indicado no existe en la base de datos."));
        nuevoFichaje.setEmpleado(empleado);

        Fichaje fichajeGuardado = fichajeRepository.save(nuevoFichaje);
        return fabricaFichajeService.crearFichajeDTO(fichajeGuardado);
    }

    public void eliminarFichaje(Integer id) {
        if (!fichajeRepository.existsById(id)) {
            throw new RuntimeException("Fichaje no encontrado");
        }
        fichajeRepository.deleteById(id);
    }
    public FichajeDTO iniciarFichaje(Integer idEmpleado) {
        Empleado empleado = empleadoRepository.findById(idEmpleado)
                .orElseThrow(() -> new RuntimeException("El empleado indicado no existe en la base de datos."));

        Optional<Fichaje> abierto = fichajeRepository
                .findFirstByEmpleado_IdEmpleadoAndHoraSalidaIsNullOrderByFechaDescHoraEntradaDesc(idEmpleado);
        if (abierto.isPresent()) {
            throw new RuntimeException("Ya hay un fichaje abierto. Cierra el anterior antes de iniciar uno nuevo.");
        }

        Fichaje fichaje = new Fichaje();
        fichaje.setEmpleado(empleado);
        fichaje.setFecha(LocalDate.now());
        fichaje.setHoraEntrada(LocalTime.now().withNano(0));

        Fichaje guardado = fichajeRepository.save(fichaje);
        return fabricaFichajeService.crearFichajeDTO(guardado);
    }
    public FichajeDTO cerrarFichaje(Integer idFichaje, String observaciones) {
        Fichaje fichaje = fichajeRepository.findById(idFichaje)
                .orElseThrow(() -> new RuntimeException("Fichaje no encontrado con ID: " + idFichaje));

        if (fichaje.getHoraSalida() != null) {
            throw new RuntimeException("Este fichaje ya está cerrado.");
        }

        fichaje.setHoraSalida(LocalTime.now().withNano(0));
        if (observaciones != null && !observaciones.isBlank()) {
            fichaje.setObservaciones(observaciones);
        }

        Fichaje guardado = fichajeRepository.save(fichaje);
        return fabricaFichajeService.crearFichajeDTO(guardado);
    }
    public Optional<FichajeDTO> obtenerFichajeAbierto(Integer idEmpleado) {
        return fichajeRepository
                .findFirstByEmpleado_IdEmpleadoAndHoraSalidaIsNullOrderByFechaDescHoraEntradaDesc(idEmpleado)
                .map(fabricaFichajeService::crearFichajeDTO);
    }
    public FichajeDTO actualizarObservaciones(Integer idFichaje, String observaciones) {
        Fichaje fichaje = fichajeRepository.findById(idFichaje)
                .orElseThrow(() -> new RuntimeException("Fichaje no encontrado con ID: " + idFichaje));

        fichaje.setObservaciones(observaciones != null && !observaciones.isBlank() ? observaciones : null);

        Fichaje guardado = fichajeRepository.save(fichaje);
        return fabricaFichajeService.crearFichajeDTO(guardado);
    }
}
