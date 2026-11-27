package healthAssist.AI.service;

import healthAssist.AI.model.Recommendation;
import healthAssist.AI.repository.RecommendationRepository;
import org.springframework.stereotype.Service;

@Service
public class RecommendationService {
    private final RecommendationRepository recommendationRepository;

    public RecommendationService(RecommendationRepository recommendationRepository) {
        this.recommendationRepository = recommendationRepository;
    }

    public Recommendation saveRecommendation(
            String text, String urgencyLevel, String action) {

        Recommendation recommendation = new Recommendation();
        recommendation.setRecommendationText(text);
        recommendation.setUrgencyLevel(urgencyLevel);
        recommendation.setRecommendedAction(action);

        return recommendationRepository.save(recommendation);
    }

}
