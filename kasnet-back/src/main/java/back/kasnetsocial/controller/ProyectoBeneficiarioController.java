package back.kasnetsocial.controller;

import back.kasnetsocial.dto.ProyectoBeneficiarioCreacionDTO;
import back.kasnetsocial.dto.ProyectoBeneficiarioDTO;
import back.kasnetsocial.service.ProyectoBeneficiarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/proyectos-beneficiarios")
/**
 * Gestiona las operaciones y logica de negocio para
 * ProyectoBeneficiarioController.
 */
public class ProyectoBeneficiarioController {

    @Autowired
    private ProyectoBeneficiarioService proyectoBeneficiarioService;

    @GetMapping
    public ResponseEntity<List<ProyectoBeneficiarioDTO>> obtenerInscripciones() {
        return ResponseEntity.ok(proyectoBeneficiarioService.obtenerTodas());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProyectoBeneficiarioDTO> obtenerInscripcion(@PathVariable Integer id) {
        return ResponseEntity.ok(proyectoBeneficiarioService.obtenerPorId(id));
    }

    @GetMapping("/proyecto/{idProyecto}")
    public ResponseEntity<List<ProyectoBeneficiarioDTO>> obtenerInscripcionesDeProyecto(
            @PathVariable Integer idProyecto) {
        return ResponseEntity.ok(proyectoBeneficiarioService.obtenerPorProyecto(idProyecto));
    }

    @GetMapping("/beneficiario/{idBeneficiario}")
    public ResponseEntity<List<ProyectoBeneficiarioDTO>> obtenerProyectosDeBeneficiario(
            @PathVariable Integer idBeneficiario) {
        return ResponseEntity.ok(proyectoBeneficiarioService.obtenerPorBeneficiario(idBeneficiario));
    }

    @PostMapping
    public ResponseEntity<ProyectoBeneficiarioDTO> crearInscripcion(@RequestBody ProyectoBeneficiarioCreacionDTO dto) {
        ProyectoBeneficiarioDTO nuevaInscripcion = proyectoBeneficiarioService.crearInscripcion(dto);
        return new ResponseEntity<>(nuevaInscripcion, HttpStatus.CREATED);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarInscripcion(@PathVariable Integer id) {
        proyectoBeneficiarioService.eliminarInscripcion(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/{id}/progreso")
    public ResponseEntity<ProyectoBeneficiarioDTO> actualizarProgreso(
            @PathVariable Integer id,
            @RequestBody java.util.Map<String, String> body) {
        String progreso = body.get("progresoMediacion");
        return ResponseEntity.ok(proyectoBeneficiarioService.actualizarProgresoMediacion(id, progreso));
    }
}
