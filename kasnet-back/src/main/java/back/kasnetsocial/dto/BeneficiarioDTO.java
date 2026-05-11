package back.kasnetsocial.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BeneficiarioDTO {
    private Integer idBeneficiario;
    private Integer idTutor;
    private String dni;
    private String nombre;
    private String apellidos;
    private LocalDate fechaNacimiento;
    private String telefono;
    private String email;
    private String direccion;
    private String situacionLaboral;
    private String estado;
    private LocalDate fechaBaja;
    private String motivoBaja;
}