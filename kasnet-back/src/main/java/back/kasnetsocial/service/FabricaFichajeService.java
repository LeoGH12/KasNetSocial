package back.kasnetsocial.service;

import back.kasnetsocial.dto.FichajeCreacionDTO;
import back.kasnetsocial.dto.FichajeDTO;
import back.kasnetsocial.model.Fichaje;
import org.springframework.stereotype.Service;
@Service
/**
 * Gestiona las operaciones y logica de negocio para FabricaFichajeService.
 */
public class FabricaFichajeService {

    public FichajeDTO crearFichajeDTO(Fichaje fichaje) {
        if (fichaje == null) return null;

        Integer idEmpleadoVinculado = null;
        String nombreEmpleado = null;
        if (fichaje.getEmpleado() != null) {
            idEmpleadoVinculado = fichaje.getEmpleado().getIdEmpleado();
            String nombre = fichaje.getEmpleado().getNombre();
            String apellidos = fichaje.getEmpleado().getApellidos();
            nombreEmpleado = ((nombre != null ? nombre : "") + " " + (apellidos != null ? apellidos : "")).trim();
        }

        return new FichajeDTO(
                fichaje.getIdFichaje(),
                idEmpleadoVinculado,
                nombreEmpleado,
                fichaje.getFecha(),
                fichaje.getHoraEntrada(),
                fichaje.getHoraSalida(),
                fichaje.getObservaciones()
        );
    }

    public Fichaje crearFichajeDesdeDTO(FichajeCreacionDTO dto) {
        if (dto == null) return null;

        Fichaje fichaje = new Fichaje();
        fichaje.setFecha(dto.getFecha());
        fichaje.setHoraEntrada(dto.getHoraEntrada());
        fichaje.setHoraSalida(dto.getHoraSalida());
        fichaje.setObservaciones(dto.getObservaciones());
        return fichaje;
    }
}
