package back.kasnetsocial.controller;

import back.kasnetsocial.dto.*;
import back.kasnetsocial.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
@RestController
@RequestMapping("/api/reportes")
/**
 * Gestiona las operaciones y logica de negocio para ReporteController.
 */
public class ReporteController {

    @Autowired
    private EstadisticasService estadisticasService;

    @Autowired
    private ExportadorPdfService exportadorPdfService;

    @Autowired
    private ExportadorExcelService exportadorExcelService;

    @Autowired
    private ExportadorWordService exportadorWordService;

    @GetMapping("/proyectos/{id}/estadisticas")
    public ResponseEntity<ReporteEstadoProyectoDTO> obtenerEstadisticasProyecto(@PathVariable Integer id) {
        return ResponseEntity.ok(estadisticasService.calcularEstadisticasProyecto(id));
    }

    @GetMapping("/proyectos/{id}/exportar")
    public ResponseEntity<byte[]> exportarReporteProyecto(@PathVariable Integer id, @RequestParam(defaultValue = "pdf") String formato) {
        ReporteExportableDTO reporte = estadisticasService.obtenerReporteExportableProyecto(id);
        return generarRespuestaArchivo(reporte, formato, "Reporte_Proyecto_" + id);
    }

    @GetMapping("/demografia/estadisticas")
    public ResponseEntity<ReporteDemograficoDTO> obtenerEstadisticasDemograficas() {
        return ResponseEntity.ok(estadisticasService.calcularDemografiaActiva());
    }

    @GetMapping("/demografia/exportar")
    public ResponseEntity<byte[]> exportarReporteDemografico(@RequestParam(defaultValue = "pdf") String formato) {
        ReporteExportableDTO reporte = estadisticasService.obtenerReporteExportableDemografico();
        return generarRespuestaArchivo(reporte, formato, "Reporte_Demografico");
    }

    @GetMapping("/fichajes/{anio}/{mes}/estadisticas")
    public ResponseEntity<ReporteHorasDTO> obtenerEstadisticasHoras(@PathVariable int anio, @PathVariable int mes) {
        return ResponseEntity.ok(estadisticasService.calcularAuditoriaHoras(anio, mes));
    }

    @GetMapping("/fichajes/{anio}/{mes}/exportar")
    public ResponseEntity<byte[]> exportarReporteHoras(@PathVariable int anio, @PathVariable int mes, @RequestParam(defaultValue = "pdf") String formato) {
        ReporteExportableDTO reporte = estadisticasService.obtenerReporteExportableHoras(anio, mes);
        return generarRespuestaArchivo(reporte, formato, "Auditoria_Horas_" + mes + "_" + anio);
    }

    @GetMapping("/carga-trabajo/estadisticas")
    public ResponseEntity<ReporteCargaTrabajoDTO> obtenerEstadisticasCarga() {
        return ResponseEntity.ok(estadisticasService.calcularCargaTrabajo());
    }

    @GetMapping("/carga-trabajo/exportar")
    public ResponseEntity<byte[]> exportarReporteCarga(@RequestParam(defaultValue = "pdf") String formato) {
        ReporteExportableDTO reporte = estadisticasService.obtenerReporteExportableCarga();
        return generarRespuestaArchivo(reporte, formato, "Informe_Carga_Personal");
    }

    @GetMapping("/familias/estadisticas")
    public ResponseEntity<ReporteFamiliaDTO> obtenerEstadisticasFamilias() {
        return ResponseEntity.ok(estadisticasService.calcularMapaFamilias());
    }

    @GetMapping("/familias/exportar")
    public ResponseEntity<byte[]> exportarReporteFamilias(@RequestParam(defaultValue = "pdf") String formato) {
        ReporteExportableDTO reporte = estadisticasService.obtenerReporteExportableFamilias();
        return generarRespuestaArchivo(reporte, formato, "Mapa_Familias");
    }

    @GetMapping("/bajas/estadisticas")
    public ResponseEntity<ReporteBajasDTO> obtenerEstadisticasBajas() {
        return ResponseEntity.ok(estadisticasService.calcularReporteBajas());
    }

    @GetMapping("/bajas/exportar")
    public ResponseEntity<byte[]> exportarReporteBajas(@RequestParam(defaultValue = "pdf") String formato) {
        ReporteExportableDTO reporte = estadisticasService.obtenerReporteExportableBajas();
        return generarRespuestaArchivo(reporte, formato, "Informe_Bajas");
    }
    private ResponseEntity<byte[]> generarRespuestaArchivo(ReporteExportableDTO reporte, String formato, String nombre) {
        byte[] bytes;
        HttpHeaders h = new HttpHeaders();
        if ("pdf".equalsIgnoreCase(formato)) {
            bytes = exportadorPdfService.exportarPdfGenerico(reporte);
            h.setContentType(MediaType.APPLICATION_PDF);
            h.setContentDispositionFormData("attachment", nombre + ".pdf");
        } else if ("excel".equalsIgnoreCase(formato)) {
            bytes = exportadorExcelService.exportarExcelGenerico(reporte);
            h.setContentType(MediaType.parseMediaType("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"));
            h.setContentDispositionFormData("attachment", nombre + ".xlsx");
        } else if ("word".equalsIgnoreCase(formato)) {
            bytes = exportadorWordService.exportarWordGenerico(reporte);
            h.setContentType(MediaType.parseMediaType("application/vnd.openxmlformats-officedocument.wordprocessingml.document"));
            h.setContentDispositionFormData("attachment", nombre + ".docx");
        } else { throw new RuntimeException("Formato no soportado"); }
        return new ResponseEntity<>(bytes, h, HttpStatus.OK);
    }
}
