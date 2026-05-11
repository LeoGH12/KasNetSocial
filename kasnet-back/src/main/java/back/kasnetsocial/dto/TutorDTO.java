package back.kasnetsocial.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TutorDTO {
    private Integer idTutor;
    private String dni;
    private String nombre;
    private String apellidos;
    private String telefono;
    private String email;
}