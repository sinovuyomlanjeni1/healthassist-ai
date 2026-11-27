package healthAssist.AI.controller;

import healthAssist.AI.dto.*;
import healthAssist.AI.service.SymptomAssessmentService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/assessments")

public class SymptomAssessmentController {
    private final SymptomAssessmentService assessmentService;

    public SymptomAssessmentController(SymptomAssessmentService assessmentService) {
        this.assessmentService = assessmentService;
    }

    @PostMapping("/{userId}")
    public ResponseEntity<AssessmentResponse> analyseSymptoms(
            @PathVariable Long userId,
            @Valid @RequestBody SymptomAssessmentRequest request) {

        AssessmentResponse response =
                assessmentService.analyseAndSave(userId, request);

        return ResponseEntity.ok(response);
    }


    @GetMapping("/{userId}")
    public ResponseEntity<List<AssessmentHistoryResponse>> getAssessmentHistory(
            @PathVariable Long userId) {

        List<AssessmentHistoryResponse> history =
                assessmentService.getAssessmentHistory(userId);

        return ResponseEntity.ok(history);
    }

}
