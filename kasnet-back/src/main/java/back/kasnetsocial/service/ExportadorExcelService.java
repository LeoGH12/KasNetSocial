package back.kasnetsocial.service;

import back.kasnetsocial.dto.ReporteExportableDTO;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.Map;
@Service
/**
 * Gestiona las operaciones y logica de negocio para ExportadorExcelService.
 */
public class ExportadorExcelService {

    public byte[] exportarExcelGenerico(ReporteExportableDTO reporte) {
        try (Workbook workbook = new XSSFWorkbook();
             ByteArrayOutputStream out = new ByteArrayOutputStream()) {

            Sheet sheet = workbook.createSheet("Reporte");

            CellStyle estiloTitulo = workbook.createCellStyle();
            Font fuenteTitulo = workbook.createFont();
            fuenteTitulo.setBold(true);
            fuenteTitulo.setFontHeightInPoints((short) 14);
            estiloTitulo.setFont(fuenteTitulo);

            CellStyle estiloClave = workbook.createCellStyle();
            Font fuenteClave = workbook.createFont();
            fuenteClave.setBold(true);
            estiloClave.setFont(fuenteClave);

            int numeroFila = 0;

            Row filaTitulo = sheet.createRow(numeroFila++);
            Cell celdaTitulo = filaTitulo.createCell(0);
            celdaTitulo.setCellValue(reporte.getTitulo());
            celdaTitulo.setCellStyle(estiloTitulo);

            if (reporte.getSubtitulo() != null) {
                Row filaSubtitulo = sheet.createRow(numeroFila++);
                filaSubtitulo.createCell(0).setCellValue(reporte.getSubtitulo());
                numeroFila++;
            }
            if (reporte.getMetricas() != null) {
                for (Map.Entry<String, String> metrica : reporte.getMetricas().entrySet()) {
                    Row fila = sheet.createRow(numeroFila++);

                    Cell celdaClave = fila.createCell(0);
                    celdaClave.setCellValue(metrica.getKey());
                    celdaClave.setCellStyle(estiloClave);

                    Cell celdaValor = fila.createCell(1);
                    celdaValor.setCellValue(metrica.getValue());
                }
            }

            sheet.autoSizeColumn(0);
            sheet.autoSizeColumn(1);

            workbook.write(out);
            return out.toByteArray();

        } catch (IOException e) {
            throw new RuntimeException("Error al generar el archivo Excel", e);
        }
    }
}
