package healthAssist.AI.controller;


import healthAssist.AI.service.EmailService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/test")
public class EmailTestController {

    private final EmailService emailService;

    public EmailTestController(EmailService emailService) {
        this.emailService = emailService;
    }

    @PostMapping("/email")
    public ResponseEntity<String> testEmail(
            @RequestParam String to) {

        emailService.sendEmail(
                to,
                "HealthAssist AI - Email Test",
                "Success! Your HealthAssist AI email service is working."
        );

        return ResponseEntity.ok("Test email sent successfully.");
    }
}
