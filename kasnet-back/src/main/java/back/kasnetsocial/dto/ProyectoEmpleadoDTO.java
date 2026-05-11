package back.kasnetsocial.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProyectoEmpleadoDTO {
    private Integer idAsignacion;
    private Integer idProyecto;
    private Integer idEmpleado;
    private String rolProyecto;
    private LocalDate fechaAsignacion;
}