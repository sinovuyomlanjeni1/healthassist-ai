package healthAssist.AI.controller;

import healthAssist.AI.service.PasswordResetService;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class PasswordResetController {

    private final PasswordResetService passwordResetService;

    public PasswordResetController(
            PasswordResetService passwordResetService) {
        this.passwordResetService = passwordResetService;
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(
            @RequestBody ForgotPasswordRequest request) {

        if (request.getEmail() == null
                || request.getEmail().isBlank()) {
            return ResponseEntity.badRequest()
                    .body(new MessageResponse("Email is required."));
        }

        passwordResetService.requestPasswordReset(
                request.getEmail().trim());

        // Same response whether or not the account exists.
        return ResponseEntity.ok(new MessageResponse(
                "If an account exists for that email, "
                        + "a password reset link will be sent."));
    }

    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(
            @RequestBody ResetPasswordRequest request) {

        if (request.getToken() == null
                || request.getToken().isBlank()) {
            return ResponseEntity.badRequest()
                    .body(new MessageResponse("Reset token is required."));
        }

        if (request.getNewPassword() == null
                || request.getNewPassword().length() < 8) {
            return ResponseEntity.badRequest()
                    .body(new MessageResponse(
                            "Password must be at least 8 characters long."));
        }

        try {
            passwordResetService.resetPassword(
                    request.getToken(),
                    request.getNewPassword());

            return ResponseEntity.ok(new MessageResponse(
                    "Password reset successfully. You can now log in."));

        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest()
                    .body(new MessageResponse(
                            "Invalid or expired password reset link."));
        }
    }

    public static class ForgotPasswordRequest {

        @Email
        @NotBlank
        private String email;

        public String getEmail() {
            return email;
        }

        public void setEmail(String email) {
            this.email = email;
        }
    }

    public static class ResetPasswordRequest {

        @NotBlank
        private String token;

        @NotBlank
        @Size(min = 8, message = "Password must be at least 8 characters")
        private String newPassword;

        public String getToken() {
            return token;
        }

        public void setToken(String token) {
            this.token = token;
        }

        public String getNewPassword() {
            return newPassword;
        }

        public void setNewPassword(String newPassword) {
            this.newPassword = newPassword;
        }
    }

    public static class MessageResponse {

        private final String message;

        public MessageResponse(String message) {
            this.message = message;
        }

        public String getMessage() {
            return message;
        }
    }
}
