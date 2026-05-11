package back.kasnetsocial.controller;

import back.kasnetsocial.dto.TutorCreacionDTO;
import back.kasnetsocial.dto.TutorDTO;
import back.kasnetsocial.service.TutorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@RestController
@RequestMapping("/api/tutores")
/**
 * Gestiona las operaciones y logica de negocio para TutorController.
 */
public class TutorController {

    @Autowired
    private TutorService tutorService;

    @GetMapping
    public ResponseEntity<List<TutorDTO>> obtenerTutores() {
        return ResponseEntity.ok(tutorService.obtenerTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<TutorDTO> obtenerTutor(@PathVariable Integer id) {
        return ResponseEntity.ok(tutorService.obtenerPorId(id));
    }

    @PostMapping
    public ResponseEntity<TutorDTO> crearTutor(@RequestBody TutorCreacionDTO dto) {
        TutorDTO nuevoTutor = tutorService.crearTutor(dto);
        return new ResponseEntity<>(nuevoTutor, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<TutorDTO> actualizarTutor(
            @PathVariable Integer id,
            @RequestBody TutorCreacionDTO dto
    ) {
        return ResponseEntity.ok(tutorService.actualizarTutor(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarTutor(@PathVariable Integer id) {
        tutorService.eliminarTutor(id);
        return ResponseEntity.noContent().build();
    }
}
