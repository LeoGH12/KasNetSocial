package back.kasnetsocial.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReporteHorasDTO {
    private int anio;
    private int mes;
    private long totalHorasAsociacion;
    private Map<String, Long> horasPorEmpleado;
}