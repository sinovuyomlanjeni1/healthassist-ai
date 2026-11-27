package healthAssist.AI.repository;

import healthAssist.AI.model.SymptomAssessment;
import healthAssist.AI.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SymptomAssessmentRepository extends JpaRepository<SymptomAssessment, Long> {
    List<SymptomAssessment> findByUser(User user);
    List<SymptomAssessment> findByUserOrderByAssessmentDateDesc(User user);

}
