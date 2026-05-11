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
@Table(name = "empleados")
public class Empleado {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_empleado")
    private Integer idEmpleado;
    @OneToOne
    @JoinColumn(name = "id_usuario", referencedColumnName = "id_usuario", unique = true)
    private Usuario usuario;

    @Column(nullable = false, unique = true, length = 9)
    private String dni;

    @Column(nullable = false, length = 100)
    private String nombre;

    @Column(nullable = false, length = 100)
    private String apellidos;

    @Column(length = 15)
    private String telefono;

    @Column(name = "email_personal", length = 100)
    private String emailPersonal;
    @Column(name = "tipo_personal", nullable = false, columnDefinition = "ENUM('CONTRATADO', 'VOLUNTARIO')")
    private String tipoPersonal;

    @Column(name = "fecha_contratacion")
    private LocalDate fechaContratacion;
    @Column(columnDefinition = "ENUM('ACTIVO', 'BAJA_MEDICA', 'BAJA_DEFINITIVA', 'VACACIONES', 'EXCEDENCIA')")
    private String estado = "ACTIVO";
}