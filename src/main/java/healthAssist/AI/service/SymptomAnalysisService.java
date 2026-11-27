
package healthAssist.AI.service;

import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.HashSet;
import java.util.Locale;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class SymptomAnalysisService {

    public AnalysisResult analyseSymptoms(String symptoms) {

        if (symptoms == null || symptoms.isBlank()) {
            return new AnalysisResult(
                    "No symptoms were provided",
                    "UNKNOWN",
                    "Select at least one symptom to receive preliminary guidance."
            );
        }

        Set<String> selectedSymptoms = Arrays.stream(
                        symptoms.toLowerCase(Locale.ROOT).split(","))
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .collect(Collectors.toCollection(HashSet::new));

        boolean fever = selectedSymptoms.contains("fever");
        boolean headache = selectedSymptoms.contains("headache");
        boolean cough = selectedSymptoms.contains("cough");
        boolean fatigue = selectedSymptoms.contains("fatigue");
        boolean chills = selectedSymptoms.contains("chills");
        boolean breathingDifficulty =
                selectedSymptoms.contains("difficulty breathing")
                        || selectedSymptoms.contains("shortness of breath")
                        || selectedSymptoms.contains("breathing difficulty");
        boolean bodyPain = selectedSymptoms.contains("body pain");
        boolean nausea = selectedSymptoms.contains("nausea");

        // Breathing difficulty requires particular attention.
        if (breathingDifficulty) {
            return new AnalysisResult(
                    "Breathing difficulty reported",
                    "URGENT",
                    "Seek urgent medical assessment. If breathing is severe "
                            + "or worsening, seek emergency medical help immediately."
            );
        }

        // Recognise a symptom pattern without claiming a diagnosis.
        int feverChillsPattern = count(fever, chills, headache, fatigue);
        int respiratoryPattern = count(cough, fever, fatigue);
        int generalSymptoms = count(bodyPain, nausea, headache, fatigue);

        if (fever && chills && (headache || fatigue || bodyPain)) {
            return new AnalysisResult(
                    "Fever and chills with additional symptoms",
                    "PROMPT ASSESSMENT",
                    "Visit a healthcare facility promptly for assessment. "
                            + "Several conditions can cause this combination, and "
                            + "testing may be needed to determine the cause."
            );
        }

        if (feverChillsPattern >= 3) {
            return new AnalysisResult(
                    "Multiple symptoms reported alongside fever or chills",
                    "PROMPT ASSESSMENT",
                    "Arrange a healthcare assessment promptly, especially "
                            + "if symptoms are worsening or you live in or have "
                            + "travelled to a malaria-risk area."
            );
        }

        if (respiratoryPattern >= 2) {
            return new AnalysisResult(
                    "Respiratory or flu-like symptoms reported",
                    "ASSESSMENT ADVISED",
                    "Consider contacting a healthcare professional for "
                            + "advice. Seek urgent care if symptoms become severe."
            );
        }

        if (fever || chills) {
            return new AnalysisResult(
                    "Fever or chills reported",
                    "ASSESSMENT ADVISED",
                    "Monitor your symptoms and contact a healthcare "
                            + "professional for advice, particularly if symptoms "
                            + "persist, worsen, or you are concerned."
            );
        }

        if (generalSymptoms > 0 || cough) {
            return new AnalysisResult(
                    "General symptoms reported",
                    "UNDETERMINED",
                    "These symptoms can have many causes. Monitor how you "
                            + "feel and seek professional advice if symptoms persist "
                            + "or worsen."
            );
        }

        return new AnalysisResult(
                "No recognised symptom pattern identified",
                "UNDETERMINED",
                "The selected symptoms do not match the rules currently "
                        + "available. This does not rule out illness. Consult a "
                        + "healthcare professional if you are concerned."
        );
    }

    private int count(boolean... symptoms) {
        int total = 0;

        for (boolean symptom : symptoms) {
            if (symptom) {
                total++;
            }
        }

        return total;
    }

    public static class AnalysisResult {

        private final String assessment;
        private final String riskLevel;
        private final String recommendation;

        public AnalysisResult(
                String assessment,
                String riskLevel,
                String recommendation) {
            this.assessment = assessment;
            this.riskLevel = riskLevel;
            this.recommendation = recommendation;
        }

        public String getAssessment() {
            return assessment;
        }

        public String getRiskLevel() {
            return riskLevel;
        }

        public String getRecommendation() {
            return recommendation;
        }
    }
}

