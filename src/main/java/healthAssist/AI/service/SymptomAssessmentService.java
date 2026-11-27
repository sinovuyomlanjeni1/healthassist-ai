package healthAssist.AI.service;

import healthAssist.AI.dto.*;
import healthAssist.AI.model.*;
import healthAssist.AI.repository.*;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service

public class SymptomAssessmentService {
    private final SymptomAssessmentRepository assessmentRepository;
    private final UserRepository userRepository;
    private final SymptomAnalysisService symptomAnalysisService;

    public SymptomAssessmentService(
            SymptomAssessmentRepository assessmentRepository,
            UserRepository userRepository,
            SymptomAnalysisService symptomAnalysisService) {
        this.assessmentRepository = assessmentRepository;
        this.userRepository = userRepository;
        this.symptomAnalysisService = symptomAnalysisService;
    }

    public AssessmentResponse analyseAndSave(
            Long userId, SymptomAssessmentRequest request) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        SymptomAnalysisService.AnalysisResult result =
                symptomAnalysisService.analyseSymptoms(request.getSymptoms());

        SymptomAssessment assessment = new SymptomAssessment();
        assessment.setUser(user);
        assessment.setSymptoms(request.getSymptoms());
        assessment.setRiskLevel(result.getRiskLevel());
        assessment.setAssessmentDate(LocalDateTime.now());

        SymptomAssessment saved = assessmentRepository.save(assessment);

        AssessmentResponse response = new AssessmentResponse();
        response.setAssessmentId(saved.getAssessmentId());
        response.setSymptoms(saved.getSymptoms());
        response.setPreliminaryAssessment(result.getAssessment());
        response.setRiskLevel(result.getRiskLevel());
        response.setRecommendation(result.getRecommendation());
        response.setRecommendedAction(
                "Consult a qualified healthcare professional for diagnosis.");

        return response;
    }


    public List<AssessmentHistoryResponse> getAssessmentHistory(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found"));

        return assessmentRepository
                .findByUserOrderByAssessmentDateDesc(user)
                .stream()
                .map(assessment -> new AssessmentHistoryResponse(
                        assessment.getAssessmentId(),
                        assessment.getAssessmentDate(),
                        assessment.getSymptoms(),
                        assessment.getRiskLevel()
                ))
                .toList();
    }

}
