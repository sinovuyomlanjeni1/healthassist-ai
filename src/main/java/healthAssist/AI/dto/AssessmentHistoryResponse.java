package healthAssist.AI.dto;

import java.time.LocalDateTime;

public class AssessmentHistoryResponse {
    private Long assessmentId;
    private LocalDateTime assessmentDate;
    private String symptoms;
    private String riskLevel;

    public AssessmentHistoryResponse() {
    }

    public AssessmentHistoryResponse(
            Long assessmentId,
            LocalDateTime assessmentDate,
            String symptoms,
            String riskLevel) {
        this.assessmentId = assessmentId;
        this.assessmentDate = assessmentDate;
        this.symptoms = symptoms;
        this.riskLevel = riskLevel;
    }

    public Long getAssessmentId() {
        return assessmentId;
    }

    public void setAssessmentId(Long assessmentId) {
        this.assessmentId = assessmentId;
    }

    public LocalDateTime getAssessmentDate() {
        return assessmentDate;
    }

    public void setAssessmentDate(LocalDateTime assessmentDate) {
        this.assessmentDate = assessmentDate;
    }

    public String getSymptoms() {
        return symptoms;
    }

    public void setSymptoms(String symptoms) {
        this.symptoms = symptoms;
    }

    public String getRiskLevel() {
        return riskLevel;
    }

    public void setRiskLevel(String riskLevel) {
        this.riskLevel = riskLevel;
    }
}
