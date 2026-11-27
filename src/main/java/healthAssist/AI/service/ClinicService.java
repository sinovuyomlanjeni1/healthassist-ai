package healthAssist.AI.service;

import healthAssist.AI.model.Clinic;
import healthAssist.AI.repository.ClinicRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ClinicService {
    private final ClinicRepository clinicRepository;

    public ClinicService(ClinicRepository clinicRepository) {
        this.clinicRepository = clinicRepository;
    }

    public List<Clinic> findClinicsByLocation(String location) {
        return clinicRepository.findByLocationContainingIgnoreCase(location);
    }

    public List<Clinic> getAllClinics() {
        return clinicRepository.findAll();
    }

}
