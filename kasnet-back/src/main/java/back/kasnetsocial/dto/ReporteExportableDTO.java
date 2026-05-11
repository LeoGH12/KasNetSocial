package back.kasnetsocial.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReporteExportableDTO {
    private String titulo;
    private String subtitulo;
    private Map<String, String> metricas;
}
