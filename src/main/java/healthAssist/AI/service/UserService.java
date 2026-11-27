package healthAssist.AI.service;

import healthAssist.AI.dto.RegisterRequest;
import healthAssist.AI.model.User;
import healthAssist.AI.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import healthAssist.AI.exception.DuplicateEmailException;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final EmailService emailService;

    public UserService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            EmailService emailService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.emailService = emailService;
    }

    public User registerUser(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateEmailException(
                    "Email address is already registered"
            );
        }

        User user = new User();
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setEmail(request.getEmail());
        user.setPhoneNumber(request.getPhoneNumber());
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        User savedUser = userRepository.save(user);

        try {
            String subject = "Welcome to HealthAssist AI!";

            String message =
                    "Hello " + savedUser.getFirstName() + ",\n\n" +
                            "Welcome to HealthAssist AI!\n\n" +
                            "Your account has been created successfully. " +
                            "You can now log in and start using HealthAssist AI " +
                            "to explore its health assessment features.\n\n" +
                            "Thank you for joining us!\n\n" +
                            "The HealthAssist AI Team";

            emailService.sendEmail(
                    savedUser.getEmail(),
                    subject,
                    message
            );

        } catch (Exception e) {
            // Email failure should not prevent the user from registering.
            System.err.println(
                    "Failed to send welcome email to "
                            + savedUser.getEmail()
                            + ": " + e.getMessage()
            );
        }

        return savedUser;
    }
}
