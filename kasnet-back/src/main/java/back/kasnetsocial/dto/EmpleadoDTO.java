package back.kasnetsocial.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class EmpleadoDTO {
    private Integer idEmpleado;
    private Integer idUsuario;
    private String dni;
    private String nombre;
    private String apellidos;
    private String telefono;
    private String emailPersonal;
    private String tipoPersonal;
    private LocalDate fechaContratacion;
    private String estado;
}