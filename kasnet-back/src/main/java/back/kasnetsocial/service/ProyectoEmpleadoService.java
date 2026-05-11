package back.kasnetsocial.service;

import back.kasnetsocial.dto.ProyectoEmpleadoCreacionDTO;
import back.kasnetsocial.dto.ProyectoEmpleadoDTO;
import back.kasnetsocial.model.Empleado;
import back.kasnetsocial.model.Proyecto;
import back.kasnetsocial.model.ProyectoEmpleado;
import back.kasnetsocial.repository.EmpleadoRepository;
import back.kasnetsocial.repository.ProyectoEmpleadoRepository;
import back.kasnetsocial.repository.ProyectoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;
@Service
/**
 * Gestiona las operaciones y logica de negocio para ProyectoEmpleadoService.
 */
public class ProyectoEmpleadoService {

    @Autowired
    private ProyectoEmpleadoRepository proyectoEmpleadoRepository;

    @Autowired
    private ProyectoRepository proyectoRepository;

    @Autowired
    private EmpleadoRepository empleadoRepository;

    @Autowired
    private FabricaProyectoEmpleadoService fabricaProyectoEmpleadoService;

    public List<ProyectoEmpleadoDTO> obtenerTodas() {
        return proyectoEmpleadoRepository.findAll().stream()
                .map(fabricaProyectoEmpleadoService::crearProyectoEmpleadoDTO)
                .collect(Collectors.toList());
    }

    public ProyectoEmpleadoDTO obtenerPorId(Integer id) {
        ProyectoEmpleado asignacion = proyectoEmpleadoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Asignación no encontrada con ID: " + id));
        return fabricaProyectoEmpleadoService.crearProyectoEmpleadoDTO(asignacion);
    }

    public List<ProyectoEmpleadoDTO> obtenerPorProyecto(Integer idProyecto) {
        return proyectoEmpleadoRepository.findByProyecto_IdProyecto(idProyecto).stream()
                .map(fabricaProyectoEmpleadoService::crearProyectoEmpleadoDTO)
                .collect(Collectors.toList());
    }

    public List<ProyectoEmpleadoDTO> obtenerPorEmpleado(Integer idEmpleado) {
        return proyectoEmpleadoRepository.findByEmpleado_IdEmpleado(idEmpleado).stream()
                .map(fabricaProyectoEmpleadoService::crearProyectoEmpleadoDTO)
                .collect(Collectors.toList());
    }

    public ProyectoEmpleadoDTO crearAsignacion(ProyectoEmpleadoCreacionDTO dto) {
        if (proyectoEmpleadoRepository.findByProyecto_IdProyectoAndEmpleado_IdEmpleado(dto.getIdProyecto(), dto.getIdEmpleado()).isPresent()) {
            throw new RuntimeException("El empleado ya se encuentra asignado a este proyecto.");
        }

        Proyecto proyecto = proyectoRepository.findById(dto.getIdProyecto())
                .orElseThrow(() -> new RuntimeException("El proyecto indicado no existe."));

        Empleado empleado = empleadoRepository.findById(dto.getIdEmpleado())
                .orElseThrow(() -> new RuntimeException("El empleado indicado no existe."));

        ProyectoEmpleado nuevaAsignacion = fabricaProyectoEmpleadoService.crearProyectoEmpleadoDesdeDTO(dto);
        nuevaAsignacion.setProyecto(proyecto);
        nuevaAsignacion.setEmpleado(empleado);

        ProyectoEmpleado asignacionGuardada = proyectoEmpleadoRepository.save(nuevaAsignacion);
        return fabricaProyectoEmpleadoService.crearProyectoEmpleadoDTO(asignacionGuardada);
    }

    public void eliminarAsignacion(Integer id) {
        if (!proyectoEmpleadoRepository.existsById(id)) {
            throw new RuntimeException("Asignación no encontrada");
        }
        proyectoEmpleadoRepository.deleteById(id);
    }
}
