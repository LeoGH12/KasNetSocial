package back.kasnetsocial.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProyectoEmpleadoCreacionDTO {
    private Integer idProyecto;
    private Integer idEmpleado;

    private String rolProyecto;

    
}