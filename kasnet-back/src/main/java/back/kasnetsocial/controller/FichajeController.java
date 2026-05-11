package back.kasnetsocial.controller;

import back.kasnetsocial.dto.FichajeCreacionDTO;
import back.kasnetsocial.dto.FichajeDTO;
import back.kasnetsocial.service.FichajeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

/**
 * Controlador que gestiona los registros de entrada y salida de los empleados.
 */
@RestController
@RequestMapping("/api/fichajes")
public class FichajeController {

    @Autowired
    private FichajeService fichajeService;

    @GetMapping
    public ResponseEntity<List<FichajeDTO>> obtenerFichajes() {
        return ResponseEntity.ok(fichajeService.obtenerTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<FichajeDTO> obtenerFichaje(@PathVariable Integer id) {
        return ResponseEntity.ok(fichajeService.obtenerPorId(id));
    }

    @GetMapping("/empleado/{idEmpleado}")
    public ResponseEntity<List<FichajeDTO>> obtenerFichajesPorEmpleado(@PathVariable Integer idEmpleado) {
        return ResponseEntity.ok(fichajeService.obtenerPorEmpleado(idEmpleado));
    }

    // Obtiene el registro de jornada actual en curso del empleado especificado.
    @GetMapping("/empleado/{idEmpleado}/abierto")
    public ResponseEntity<FichajeDTO> obtenerFichajeAbierto(@PathVariable Integer idEmpleado) {
        Optional<FichajeDTO> abierto = fichajeService.obtenerFichajeAbierto(idEmpleado);
        return abierto.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.noContent().build());
    }

    @PostMapping
    public ResponseEntity<FichajeDTO> crearFichaje(@RequestBody FichajeCreacionDTO dto) {
        FichajeDTO nuevoFichaje = fichajeService.crearFichaje(dto);
        return new ResponseEntity<>(nuevoFichaje, HttpStatus.CREATED);
    }

    // Inicia un nuevo registro de jornada para el empleado.
    @PostMapping("/iniciar")
    public ResponseEntity<FichajeDTO> iniciarFichaje(@RequestBody FichajeCreacionDTO dto) {
        FichajeDTO abierto = fichajeService.iniciarFichaje(dto.getIdEmpleado());
        return new ResponseEntity<>(abierto, HttpStatus.CREATED);
    }

    // Finaliza un registro de jornada en curso.
    @RequestMapping(value = "/{id}/cerrar", method = { RequestMethod.PATCH, RequestMethod.PUT })
    public ResponseEntity<FichajeDTO> cerrarFichaje(
            @PathVariable Integer id,
            @RequestBody(required = false) FichajeCreacionDTO dto) {
        String observaciones = (dto != null) ? dto.getObservaciones() : null;
        FichajeDTO cerrado = fichajeService.cerrarFichaje(id, observaciones);
        return ResponseEntity.ok(cerrado);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarFichaje(@PathVariable Integer id) {
        fichajeService.eliminarFichaje(id);
        return ResponseEntity.noContent().build();
    }

    // Actualiza las anotaciones de un registro de jornada especifico.
    @RequestMapping(value = "/{id}/observacion", method = { RequestMethod.PATCH, RequestMethod.PUT })
    public ResponseEntity<FichajeDTO> actualizarObservacion(
            @PathVariable Integer id,
            @RequestBody FichajeCreacionDTO dto) {
        String observaciones = (dto != null) ? dto.getObservaciones() : null;
        FichajeDTO actualizado = fichajeService.actualizarObservaciones(id, observaciones);
        return ResponseEntity.ok(actualizado);
    }
}
