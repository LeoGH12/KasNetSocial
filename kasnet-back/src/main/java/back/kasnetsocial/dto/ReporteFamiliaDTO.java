package back.kasnetsocial.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReporteFamiliaDTO {
    private int totalFamilias;
    private int totalMenoresAtendidos;
    private Map<String, List<String>> menoresPorFamilia;
}