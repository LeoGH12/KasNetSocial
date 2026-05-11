package back.kasnetsocial.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReporteCargaTrabajoDTO {
    private int totalPersonalAsignado;
    private Map<String, Integer> proyectosPorEmpleado;
    private Map<String, Long> beneficiariosPorEmpleado;
}