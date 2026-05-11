package back.kasnetsocial.service;

import back.kasnetsocial.dto.*;
import back.kasnetsocial.model.*;
import back.kasnetsocial.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.*;
import java.util.*;
import java.util.stream.Collectors;

@Service
/**
 * Gestiona las operaciones y logica de negocio para EstadisticasService.
 */
public class EstadisticasService {

    @Autowired
    private ProyectoRepository proyectoRepository;

    @Autowired
    private ProyectoBeneficiarioRepository inscripcionRepository;

    @Autowired
    private BeneficiarioRepository beneficiarioRepository;

    @Autowired
    private FichajeRepository fichajeRepository;

    @Autowired
    private EmpleadoRepository empleadoRepository;

    @Autowired
    private ProyectoEmpleadoRepository asignacionEmpleadoRepository;

    @Autowired
    private TutorRepository tutorRepository;

    public ReporteEstadoProyectoDTO calcularEstadisticasProyecto(Integer idProyecto) {
        Proyecto proyecto = proyectoRepository.findById(idProyecto)
                .orElseThrow(() -> new RuntimeException("Proyecto no encontrado con ID: " + idProyecto));
        long total = inscripcionRepository.countByProyecto_IdProyecto(idProyecto);
        long enCurso = inscripcionRepository.countByProyecto_IdProyectoAndEstadoInscripcion(idProyecto, "EN_CURSO");
        long finalizados = inscripcionRepository.countByProyecto_IdProyectoAndEstadoInscripcion(idProyecto, "FINALIZADO");
        long abandonos = inscripcionRepository.countByProyecto_IdProyectoAndEstadoInscripcion(idProyecto, "ABANDONO");

        double porcentajeExito = total > 0 ? (finalizados * 100.0) / total : 0.0;
        double porcentajeAbandono = total > 0 ? (abandonos * 100.0) / total : 0.0;

        return new ReporteEstadoProyectoDTO(
                proyecto.getIdProyecto(), proyecto.getNombre(), total, enCurso,
                finalizados, abandonos,
                Math.round(porcentajeExito * 100.0) / 100.0, Math.round(porcentajeAbandono * 100.0) / 100.0
        );
    }

    public ReporteExportableDTO obtenerReporteExportableProyecto(Integer idProyecto) {
        ReporteEstadoProyectoDTO datos = calcularEstadisticasProyecto(idProyecto);
        ReporteExportableDTO reporteGenerico = new ReporteExportableDTO();
        reporteGenerico.setTitulo("Informe de Impacto y Retención");
        reporteGenerico.setSubtitulo("Proyecto: " + datos.getNombreProyecto() + " | " + LocalDate.now());

        Map<String, String> m = new LinkedHashMap<>();
        m.put("Total inscritos", String.valueOf(datos.getTotalInscritos()));
        m.put("En curso", String.valueOf(datos.getEnCurso()));
        m.put("Finalizados", String.valueOf(datos.getFinalizados()));
        m.put("Abandonos", String.valueOf(datos.getAbandonos()));
        m.put("Tasa Éxito", datos.getPorcentajeExito() + "%");
        m.put("Tasa Abandono", datos.getPorcentajeAbandono() + "%");
        reporteGenerico.setMetricas(m);
        return reporteGenerico;
    }

    public ReporteDemograficoDTO calcularDemografiaActiva() {
        List<Beneficiario> activos = beneficiarioRepository.findByEstado("ACTIVO");
        long menores = 0, jovenes = 0, adultos = 0;
        for (Beneficiario b : activos) {
            int edad = Period.between(b.getFechaNacimiento(), LocalDate.now()).getYears();
            if (edad < 18) menores++;
            else if (edad <= 30) jovenes++;
            else adultos++;
        }
        Map<String, Long> lab = activos.stream().collect(Collectors.groupingBy(Beneficiario::getSituacionLaboral, Collectors.counting()));
        return new ReporteDemograficoDTO(activos.size(), menores, jovenes, adultos, lab);
    }

    public ReporteExportableDTO obtenerReporteExportableDemografico() {
        ReporteDemograficoDTO datos = calcularDemografiaActiva();
        ReporteExportableDTO r = new ReporteExportableDTO();
        r.setTitulo("Informe Demográfico Activo");
        r.setSubtitulo("Asociación Ciudad Joven | " + LocalDate.now());
        Map<String, String> m = new LinkedHashMap<>();
        m.put("Total Activos", String.valueOf(datos.getTotalActivos()));
        m.put("Menores (<18)", String.valueOf(datos.getMenores()));
        m.put("Jóvenes (18-30)", String.valueOf(datos.getJovenes()));
        m.put("Adultos (>30)", String.valueOf(datos.getAdultos()));
        m.put("--- Situación Laboral ---", "");
        datos.getSituacionLaboral().forEach((k, v) -> m.put(" - " + k, String.valueOf(v)));
        r.setMetricas(m);
        return r;
    }

    public ReporteHorasDTO calcularAuditoriaHoras(int anio, int mes) {
        LocalDate inicio = YearMonth.of(anio, mes).atDay(1);
        LocalDate fin = YearMonth.of(anio, mes).atEndOfMonth();
        List<Fichaje> fichajes = fichajeRepository.findByFechaBetweenAndHoraSalidaIsNotNull(inicio, fin);
        Map<String, Long> hpe = new LinkedHashMap<>();
        long total = 0;
        for (Fichaje f : fichajes) {
            String nom = f.getEmpleado().getNombre() + " " + f.getEmpleado().getApellidos();
            long horas = Duration.between(f.getHoraEntrada(), f.getHoraSalida()).toHours();
            hpe.put(nom, hpe.getOrDefault(nom, 0L) + horas);
            total += horas;
        }
        return new ReporteHorasDTO(anio, mes, total, hpe);
    }

    public ReporteExportableDTO obtenerReporteExportableHoras(int anio, int mes) {
        ReporteHorasDTO d = calcularAuditoriaHoras(anio, mes);
        ReporteExportableDTO r = new ReporteExportableDTO();
        r.setTitulo("Auditoría de Horas");
        r.setSubtitulo("Periodo: " + mes + "/" + anio);
        Map<String, String> m = new LinkedHashMap<>();
        m.put("Total Horas Asociación", d.getTotalHorasAsociacion() + "h");
        m.put("--- Desglose ---", "");
        d.getHorasPorEmpleado().forEach((k, v) -> m.put(" - " + k, v + "h"));
        r.setMetricas(m);
        return r;
    }

    public ReporteCargaTrabajoDTO calcularCargaTrabajo() {
        List<Empleado> empleadosActivos = empleadoRepository.findByEstado("ACTIVO");
        Map<String, Integer> proyectosPorEmpleado = new LinkedHashMap<>();
        Map<String, Long> beneficiariosPorEmpleado = new LinkedHashMap<>();
        for (Empleado e : empleadosActivos) {
            String nombre = e.getNombre() + " " + e.getApellidos();
            List<ProyectoEmpleado> susAsignaciones = asignacionEmpleadoRepository.findByEmpleado_IdEmpleado(e.getIdEmpleado());
            proyectosPorEmpleado.put(nombre, susAsignaciones.size());
            long totalBeneficiarios = 0;
            for (ProyectoEmpleado pe : susAsignaciones) {
                totalBeneficiarios += inscripcionRepository.countByProyecto_IdProyecto(pe.getProyecto().getIdProyecto());
            }
            beneficiariosPorEmpleado.put(nombre, totalBeneficiarios);
        }
        return new ReporteCargaTrabajoDTO(proyectosPorEmpleado.size(), proyectosPorEmpleado, beneficiariosPorEmpleado);
    }

    public ReporteExportableDTO obtenerReporteExportableCarga() {
        ReporteCargaTrabajoDTO datos = calcularCargaTrabajo();
        ReporteExportableDTO r = new ReporteExportableDTO();
        r.setTitulo("Carga de Trabajo del Personal");
        r.setSubtitulo("Estado de la plantilla | " + LocalDate.now());
        Map<String, String> m = new LinkedHashMap<>();
        m.put("Personal Activo Total", String.valueOf(datos.getTotalPersonalAsignado()));
        m.put("--- Proyectos por Persona ---", "");
        datos.getProyectosPorEmpleado().forEach((k, v) -> m.put(" - " + k, v + " proyectos"));
        m.put("--- Beneficiarios a Cargo ---", "");
        datos.getBeneficiariosPorEmpleado().forEach((k, v) -> m.put(" - " + k, v + " beneficiarios"));
        r.setMetricas(m);
        return r;
    }

    public ReporteFamiliaDTO calcularMapaFamilias() {
        List<Tutor> todosLosTutores = tutorRepository.findAll();
        Map<String, List<String>> familias = new LinkedHashMap<>();
        int totalMenoresAtendidos = 0;

        for (Tutor tutor : todosLosTutores) {
            List<Beneficiario> menores = beneficiarioRepository.findByTutor_IdTutor(tutor.getIdTutor());
            if (!menores.isEmpty()) {
                String nombreTutor = tutor.getNombre() + " " + tutor.getApellidos() + " (DNI: " + tutor.getDni() + ")";
                List<String> nombresMenores = menores.stream()
                        .map(m -> m.getNombre() + " " + m.getApellidos())
                        .collect(Collectors.toList());
                familias.put(nombreTutor, nombresMenores);
                totalMenoresAtendidos += menores.size();
            }
        }
        return new ReporteFamiliaDTO(familias.size(), totalMenoresAtendidos, familias);
    }

    public ReporteExportableDTO obtenerReporteExportableFamilias() {
        ReporteFamiliaDTO datos = calcularMapaFamilias();
        ReporteExportableDTO reporteGenerico = new ReporteExportableDTO();
        reporteGenerico.setTitulo("Mapa de Núcleos Familiares y Menores");
        reporteGenerico.setSubtitulo("Familias activas en la Asociación | Fecha: " + LocalDate.now());

        Map<String, String> metricas = new LinkedHashMap<>();
        metricas.put("TOTAL FAMILIAS ATENDIDAS", String.valueOf(datos.getTotalFamilias()));
        metricas.put("TOTAL MENORES VINCULADOS", String.valueOf(datos.getTotalMenoresAtendidos()));
        metricas.put("--- DESGLOSE POR NÚCLEO FAMILIAR ---", "");

        if (datos.getMenoresPorFamilia() != null) {
            for (Map.Entry<String, List<String>> entry : datos.getMenoresPorFamilia().entrySet()) {
                String menoresUnidos = String.join(" | ", entry.getValue());
                metricas.put("Familia: " + entry.getKey(), "Menores: " + menoresUnidos);
            }
        }
        reporteGenerico.setMetricas(metricas);
        return reporteGenerico;
    }

    public ReporteBajasDTO calcularReporteBajas() {
        List<Beneficiario> bajas = beneficiarioRepository.findByEstado("BAJA");

        List<String> nombresBajas = bajas.stream()
                .map(b -> {
                    String motivo = (b.getMotivoBaja() != null && !b.getMotivoBaja().isBlank())
                            ? " | Motivo: " + b.getMotivoBaja()
                            : " | Motivo: No especificado";
                    return b.getNombre() + " " + b.getApellidos() + " (DNI: " + b.getDni() + ")" + motivo;
                })
                .collect(Collectors.toList());

        return new ReporteBajasDTO(bajas.size(), nombresBajas);
    }

    public ReporteExportableDTO obtenerReporteExportableBajas() {
        ReporteBajasDTO datos = calcularReporteBajas();
        ReporteExportableDTO reporteGenerico = new ReporteExportableDTO();
        reporteGenerico.setTitulo("Informe Histórico de Bajas");
        reporteGenerico.setSubtitulo("Beneficiarios inactivos | Fecha: " + LocalDate.now());

        Map<String, String> metricas = new LinkedHashMap<>();
        metricas.put("TOTAL DE BAJAS REGISTRADAS", String.valueOf(datos.getTotalBajas()));
        metricas.put("--- LISTADO DE PERSONAS ---", "");

        if (datos.getPersonasDadasDeBaja() != null && !datos.getPersonasDadasDeBaja().isEmpty()) {
            for (String persona : datos.getPersonasDadasDeBaja()) {
                metricas.put(" - " + persona, "");
            }
        } else {
            metricas.put("No hay registros", "N/A");
        }

        reporteGenerico.setMetricas(metricas);
        return reporteGenerico;
    }
}