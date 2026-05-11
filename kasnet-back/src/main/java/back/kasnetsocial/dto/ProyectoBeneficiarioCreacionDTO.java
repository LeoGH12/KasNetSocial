package back.kasnetsocial.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProyectoBeneficiarioCreacionDTO {
    private Integer idProyecto;
    private Integer idBeneficiario;
    private String estadoInscripcion;
    private String progresoMediacion;
}