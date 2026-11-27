package healthAssist.AI.dto;

public class AssessmentResponse {

    private Long assessmentId;
    private String symptoms;
    private String preliminaryAssessment;
    private String riskLevel;
    private String recommendation;
    private String recommendedAction;

    //Constructor
    public AssessmentResponse(){
    }

    //Getters and Setters
    public Long getAssessmentId() {
        return assessmentId; }
    public void setAssessmentId(Long assessmentId) {
        this.assessmentId = assessmentId; }
    public String getSymptoms() {
        return symptoms; }
    public void setSymptoms(String symptoms) {
        this.symptoms = symptoms; }
    public String getPreliminaryAssessment() {
        return preliminaryAssessment; }
    public void setPreliminaryAssessment(String preliminaryAssessment) {
        this.preliminaryAssessment = preliminaryAssessment; }
    public String getRiskLevel() {
        return riskLevel; }
    public void setRiskLevel(String riskLevel) {
        this.riskLevel = riskLevel; }
    public String getRecommendation() {
        return recommendation; }
    public void setRecommendation(String recommendation) {
        this.recommendation = recommendation; }
    public String getRecommendedAction() {
        return recommendedAction; }
    public void setRecommendedAction(String recommendedAction) {
        this.recommendedAction = recommendedAction; }

}
