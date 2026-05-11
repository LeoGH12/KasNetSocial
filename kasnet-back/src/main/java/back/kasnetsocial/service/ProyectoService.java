package back.kasnetsocial.service;

import back.kasnetsocial.dto.ProyectoCreacionDTO;
import back.kasnetsocial.dto.ProyectoDTO;
import back.kasnetsocial.model.Proyecto;
import back.kasnetsocial.repository.ProyectoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;
@Service
/**
 * Gestiona las operaciones y logica de negocio para ProyectoService.
 */
public class ProyectoService {

    @Autowired
    private ProyectoRepository proyectoRepository;

    @Autowired
    private FabricaProyectoService fabricaProyectoService;

    public List<ProyectoDTO> obtenerTodos() {
        return proyectoRepository.findAll().stream()
                .map(fabricaProyectoService::crearProyectoDTO)
                .collect(Collectors.toList());
    }

    public ProyectoDTO obtenerPorId(Integer id) {
        Proyecto proyecto = proyectoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Proyecto no encontrado con ID: " + id));
        return fabricaProyectoService.crearProyectoDTO(proyecto);
    }

    public List<ProyectoDTO> obtenerPorEstado(String estado) {
        return proyectoRepository.findByEstado(estado).stream()
                .map(fabricaProyectoService::crearProyectoDTO)
                .collect(Collectors.toList());
    }

    public ProyectoDTO crearProyecto(ProyectoCreacionDTO dto) {
        Proyecto nuevoProyecto = fabricaProyectoService.crearProyectoDesdeDTO(dto);
        Proyecto proyectoGuardado = proyectoRepository.save(nuevoProyecto);
        return fabricaProyectoService.crearProyectoDTO(proyectoGuardado);
    }

    public ProyectoDTO actualizarProyecto(Integer id, ProyectoCreacionDTO dto) {
        Proyecto proyecto = proyectoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Proyecto no encontrado con ID: " + id));

        proyecto.setNombre(dto.getNombre());
        proyecto.setDescripcion(dto.getDescripcion());
        proyecto.setFechaInicio(dto.getFechaInicio());
        proyecto.setFechaFin(dto.getFechaFin());
        if (dto.getEstado() != null && !dto.getEstado().isBlank()) {
            proyecto.setEstado(dto.getEstado());
        }

        Proyecto guardado = proyectoRepository.save(proyecto);
        return fabricaProyectoService.crearProyectoDTO(guardado);
    }

    public void eliminarProyecto(Integer id) {
        if (!proyectoRepository.existsById(id)) {
            throw new RuntimeException("Proyecto no encontrado");
        }
        proyectoRepository.deleteById(id);
    }
}
