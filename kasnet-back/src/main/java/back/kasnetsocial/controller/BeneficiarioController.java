package back.kasnetsocial.controller;

import back.kasnetsocial.dto.BeneficiarioCreacionDTO;
import back.kasnetsocial.dto.BeneficiarioDTO;
import back.kasnetsocial.service.BeneficiarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Controlador que expone las operaciones para la gestion de beneficiarios.
 */
@RestController
@RequestMapping("/api/beneficiarios")
public class BeneficiarioController {

    @Autowired
    private BeneficiarioService beneficiarioService;

    @GetMapping
    public ResponseEntity<List<BeneficiarioDTO>> obtenerBeneficiarios() {
        return ResponseEntity.ok(beneficiarioService.obtenerTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<BeneficiarioDTO> obtenerBeneficiario(@PathVariable Integer id) {
        return ResponseEntity.ok(beneficiarioService.obtenerPorId(id));
    }

    @GetMapping("/tutor/{idTutor}")
    public ResponseEntity<List<BeneficiarioDTO>> obtenerBeneficiariosPorTutor(@PathVariable Integer idTutor) {
        return ResponseEntity.ok(beneficiarioService.obtenerPorTutor(idTutor));
    }

    @PostMapping
    public ResponseEntity<BeneficiarioDTO> crearBeneficiario(@RequestBody BeneficiarioCreacionDTO dto) {
        BeneficiarioDTO nuevoBeneficiario = beneficiarioService.crearBeneficiario(dto);
        return new ResponseEntity<>(nuevoBeneficiario, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<BeneficiarioDTO> actualizarBeneficiario(
            @PathVariable Integer id,
            @RequestBody BeneficiarioCreacionDTO dto
    ) {
        return ResponseEntity.ok(beneficiarioService.actualizarBeneficiario(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarBeneficiario(@PathVariable Integer id) {
        beneficiarioService.eliminarBeneficiario(id);
        return ResponseEntity.noContent().build();
    }
}
