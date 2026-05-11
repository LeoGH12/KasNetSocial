package back.kasnetsocial.service;

import back.kasnetsocial.dto.ReporteExportableDTO;
import com.lowagie.text.*;
import com.lowagie.text.pdf.PdfWriter;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.util.Map;
@Service
/**
 * Gestiona las operaciones y logica de negocio para ExportadorPdfService.
 */
public class ExportadorPdfService {

    public byte[] exportarPdfGenerico(ReporteExportableDTO reporte) {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        Document document = new Document(PageSize.A4);
        PdfWriter.getInstance(document, out);
        document.open();

        Font fontTitulo = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 18);
        Paragraph titulo = new Paragraph(reporte.getTitulo(), fontTitulo);
        titulo.setAlignment(Element.ALIGN_CENTER);
        document.add(titulo);

        if (reporte.getSubtitulo() != null) {
            Font fontSub = FontFactory.getFont(FontFactory.HELVETICA, 12);
            Paragraph subtitulo = new Paragraph(reporte.getSubtitulo(), fontSub);
            subtitulo.setAlignment(Element.ALIGN_CENTER);
            subtitulo.setSpacingBefore(10);
            subtitulo.setSpacingAfter(20);
            document.add(subtitulo);
        }
        Font fontClave = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 12);
        Font fontValor = FontFactory.getFont(FontFactory.HELVETICA, 12);

        if (reporte.getMetricas() != null) {
            for (Map.Entry<String, String> metrica : reporte.getMetricas().entrySet()) {
                Paragraph p = new Paragraph();
                p.add(new Chunk(metrica.getKey() + ": ", fontClave));
                p.add(new Chunk(metrica.getValue(), fontValor));
                p.setSpacingAfter(10);
                document.add(p);
            }
        }

        document.close();
        return out.toByteArray();
    }
}
