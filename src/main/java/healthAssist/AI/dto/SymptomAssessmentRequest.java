package healthAssist.AI.dto;

import jakarta.validation.constraints.NotBlank;

public class SymptomAssessmentRequest {
    @NotBlank(message = "Symptoms are requied")
    private String symptoms;

    public SymptomAssessmentRequest(){

    }
    public String getSymptoms() { return symptoms; }
    public void setSymptoms(String symptoms) { this.symptoms = symptoms; }

}
