package back.kasnetsocial.controller;

import back.kasnetsocial.dto.ProyectoCreacionDTO;
import back.kasnetsocial.dto.ProyectoDTO;
import back.kasnetsocial.service.ProyectoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Controlador que proporciona las operaciones para la administracion de proyectos.
 */
@RestController
@RequestMapping("/api/proyectos")
public class ProyectoController {

    @Autowired
    private ProyectoService proyectoService;

    @GetMapping
    public ResponseEntity<List<ProyectoDTO>> obtenerProyectos() {
        return ResponseEntity.ok(proyectoService.obtenerTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProyectoDTO> obtenerProyecto(@PathVariable Integer id) {
        return ResponseEntity.ok(proyectoService.obtenerPorId(id));
    }

    @GetMapping("/estado/{estado}")
    public ResponseEntity<List<ProyectoDTO>> obtenerProyectosPorEstado(@PathVariable String estado) {
        return ResponseEntity.ok(proyectoService.obtenerPorEstado(estado.toUpperCase()));
    }

    @PostMapping
    public ResponseEntity<ProyectoDTO> crearProyecto(@RequestBody ProyectoCreacionDTO dto) {
        ProyectoDTO nuevoProyecto = proyectoService.crearProyecto(dto);
        return new ResponseEntity<>(nuevoProyecto, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ProyectoDTO> actualizarProyecto(
            @PathVariable Integer id,
            @RequestBody ProyectoCreacionDTO dto
    ) {
        return ResponseEntity.ok(proyectoService.actualizarProyecto(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarProyecto(@PathVariable Integer id) {
        proyectoService.eliminarProyecto(id);
        return ResponseEntity.noContent().build();
    }
}
