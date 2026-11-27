package healthAssist.AI.controller;

import healthAssist.AI.model.Recommendation;
import healthAssist.AI.service.RecommendationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/recommendations")

public class RecommendationController {
    private final RecommendationService recommendationService;

    public RecommendationController(RecommendationService recommendationService) {
        this.recommendationService = recommendationService;
    }

    @PostMapping
    public ResponseEntity<Recommendation> createRecommendation(
            @RequestParam String text,
            @RequestParam String urgencyLevel,
            @RequestParam String action) {

        Recommendation recommendation =
                recommendationService.saveRecommendation(
                        text, urgencyLevel, action);

        return ResponseEntity.ok(recommendation);
    }

}
