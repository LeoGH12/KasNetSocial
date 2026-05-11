package back.kasnetsocial.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "proyecto_beneficiario")
public class ProyectoBeneficiario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_inscripcion")
    private Integer idInscripcion;
    @ManyToOne
    @JoinColumn(name = "id_proyecto", nullable = false)
    private Proyecto proyecto;
    @ManyToOne
    @JoinColumn(name = "id_beneficiario", nullable = false)
    private Beneficiario beneficiario;

    @Column(name = "fecha_inscripcion", nullable = false)
    private LocalDate fechaInscripcion;
    @Column(name = "estado_inscripcion", columnDefinition = "ENUM('EN_CURSO', 'FINALIZADO', 'ABANDONO')")
    private String estadoInscripcion = "EN_CURSO";

    @Column(name = "progreso_mediacion", columnDefinition = "TEXT")
    private String progresoMediacion;
}