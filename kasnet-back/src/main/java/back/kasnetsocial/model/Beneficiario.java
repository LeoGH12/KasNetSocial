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
@Table(name = "beneficiarios")
public class Beneficiario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_beneficiario")
    private Integer idBeneficiario;
    @ManyToOne
    @JoinColumn(name = "id_tutor")
    private Tutor tutor;

    @Column(unique = true, length = 9)
    private String dni;

    @Column(nullable = false, length = 100)
    private String nombre;

    @Column(nullable = false, length = 100)
    private String apellidos;

    @Column(name = "fecha_nacimiento", nullable = false)
    private LocalDate fechaNacimiento;

    @Column(length = 15)
    private String telefono;

    @Column(length = 100)
    private String email;

    @Column(length = 255)
    private String direccion;

    @Column(name = "situacion_laboral", columnDefinition = "ENUM('DESEMPLEADO', 'ESTUDIANTE', 'EMPLEADO', 'JUBILADO', 'OTRO')")
    private String situacionLaboral;

    @Column(columnDefinition = "ENUM('ACTIVO', 'BAJA')")
    private String estado = "ACTIVO";

    @Column(name = "fecha_baja")
    private LocalDate fechaBaja;

    @Column(name = "motivo_baja", columnDefinition = "TEXT")
    private String motivoBaja;
}