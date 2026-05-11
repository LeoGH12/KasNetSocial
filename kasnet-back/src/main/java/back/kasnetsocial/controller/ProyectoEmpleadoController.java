package back.kasnetsocial.controller;

import back.kasnetsocial.dto.ProyectoEmpleadoCreacionDTO;
import back.kasnetsocial.dto.ProyectoEmpleadoDTO;
import back.kasnetsocial.service.ProyectoEmpleadoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@RestController
@RequestMapping("/api/proyectos-empleados")
/**
 * Gestiona las operaciones y logica de negocio para ProyectoEmpleadoController.
 */
public class ProyectoEmpleadoController {

    @Autowired
    private ProyectoEmpleadoService proyectoEmpleadoService;

    @GetMapping
    public ResponseEntity<List<ProyectoEmpleadoDTO>> obtenerAsignaciones() {
        return ResponseEntity.ok(proyectoEmpleadoService.obtenerTodas());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProyectoEmpleadoDTO> obtenerAsignacion(@PathVariable Integer id) {
        return ResponseEntity.ok(proyectoEmpleadoService.obtenerPorId(id));
    }

    @GetMapping("/proyecto/{idProyecto}")
    public ResponseEntity<List<ProyectoEmpleadoDTO>> obtenerEquipoDeProyecto(@PathVariable Integer idProyecto) {
        return ResponseEntity.ok(proyectoEmpleadoService.obtenerPorProyecto(idProyecto));
    }

    @GetMapping("/empleado/{idEmpleado}")
    public ResponseEntity<List<ProyectoEmpleadoDTO>> obtenerProyectosDeEmpleado(@PathVariable Integer idEmpleado) {
        return ResponseEntity.ok(proyectoEmpleadoService.obtenerPorEmpleado(idEmpleado));
    }

    @PostMapping
    public ResponseEntity<ProyectoEmpleadoDTO> crearAsignacion(@RequestBody ProyectoEmpleadoCreacionDTO dto) {
        ProyectoEmpleadoDTO nuevaAsignacion = proyectoEmpleadoService.crearAsignacion(dto);
        return new ResponseEntity<>(nuevaAsignacion, HttpStatus.CREATED);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarAsignacion(@PathVariable Integer id) {
        proyectoEmpleadoService.eliminarAsignacion(id);
        return ResponseEntity.noContent().build();
    }
}
