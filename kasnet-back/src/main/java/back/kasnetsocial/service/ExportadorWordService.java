package back.kasnetsocial.service;

import back.kasnetsocial.dto.ReporteExportableDTO;
import org.apache.poi.xwpf.usermodel.*;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.Map;

@Service
/**
 * Gestiona las operaciones y logica de negocio para ExportadorWordService.
 */
public class ExportadorWordService {

    public byte[] exportarWordGenerico(ReporteExportableDTO reporte) {
        try (XWPFDocument document = new XWPFDocument();
             ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            XWPFParagraph titulo = document.createParagraph();
            titulo.setAlignment(ParagraphAlignment.CENTER);
            XWPFRun runTitulo = titulo.createRun();
            runTitulo.setText(reporte.getTitulo());
            runTitulo.setBold(true);
            runTitulo.setFontSize(16);
            if (reporte.getSubtitulo() != null) {
                XWPFParagraph subtitulo = document.createParagraph();
                subtitulo.setAlignment(ParagraphAlignment.CENTER);
                XWPFRun runSubtitulo = subtitulo.createRun();
                runSubtitulo.setText(reporte.getSubtitulo());
                runSubtitulo.setFontSize(12);
                runSubtitulo.addBreak();
            }
            if (reporte.getMetricas() != null) {
                for (Map.Entry<String, String> metrica : reporte.getMetricas().entrySet()) {
                    XWPFParagraph parrafoMetrica = document.createParagraph();
                    XWPFRun runClave = parrafoMetrica.createRun();
                    runClave.setText(metrica.getKey() + ": ");
                    runClave.setBold(true);
                    XWPFRun runValor = parrafoMetrica.createRun();
                    runValor.setText(metrica.getValue());
                }
            }
            document.write(out);
            return out.toByteArray();

        } catch (IOException e) {
            throw new RuntimeException("Error al generar el archivo Word", e);
        }
    }
}