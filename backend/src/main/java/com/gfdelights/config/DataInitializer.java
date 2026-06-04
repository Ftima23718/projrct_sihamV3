package com.gfdelights.config;

import com.gfdelights.entity.User;
import com.gfdelights.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        seedAdminUser("admin@email.com", "admin123");
    }

    private void seedAdminUser(String email, String password) {
        if (!userRepository.existsByEmail(email)) {
            User admin = User.builder()
                    .email(email)
                    .password(passwordEncoder.encode(password))
                    .fullName("Administrator")
                    .role(User.Role.ADMIN)
                    .build();

            userRepository.save(admin);
            log.info("Created default admin '{}' / password '{}'", email, password);
        } else {
            log.info("Admin '{}' already exists", email);
        }
    }
}
