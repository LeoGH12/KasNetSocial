package back.kasnetsocial.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReporteDemograficoDTO {
    private long totalActivos;
    private long menores;
    private long jovenes;
    private long adultos;
    private Map<String, Long> situacionLaboral;
}