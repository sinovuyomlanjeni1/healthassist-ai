package healthAssist.AI.repository;

import healthAssist.AI.model.Clinic;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ClinicRepository extends JpaRepository<Clinic, Long> {
    List<Clinic> findByLocationContainingIgnoreCase(String location);
}

