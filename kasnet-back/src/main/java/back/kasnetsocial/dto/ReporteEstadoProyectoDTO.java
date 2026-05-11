package back.kasnetsocial.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReporteEstadoProyectoDTO {
    private Integer idProyecto;
    private String nombreProyecto;
    private long totalInscritos;
    private long enCurso;
    private long finalizados;
    private long abandonos;
    private double porcentajeExito;
    private double porcentajeAbandono;
}