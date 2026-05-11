package back.kasnetsocial.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProyectoBeneficiarioDTO {
    private Integer idInscripcion;
    private Integer idProyecto;
    private Integer idBeneficiario;
    private LocalDate fechaInscripcion;
    private String estadoInscripcion;
    private String progresoMediacion;
}