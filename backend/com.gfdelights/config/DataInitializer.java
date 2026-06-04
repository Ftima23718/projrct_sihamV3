package com.gfdelights.config;

import com.gfdelights.entity.Category;
import com.gfdelights.entity.Product;
import com.gfdelights.entity.User;
import com.gfdelights.repository.CategoryRepository;
import com.gfdelights.repository.ProductRepository;
import com.gfdelights.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {
    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);

    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(String... args) throws Exception {
        seedUsers();
        List<Category> categories = seedCategories();
        seedProducts(categories);
        log.info("DataInitializer finished");
    }

    private void seedUsers() {
        String[] adminEmails = {"admin@gfdelights.local", "admin@email.com"};

        for (String adminEmail : adminEmails) {
            if (!userRepository.existsByEmail(adminEmail)) {
                User admin = new User();
                admin.setName("Administrator");
                admin.setEmail(adminEmail);
                admin.setPassword(passwordEncoder.encode("admin123"));
                admin.setRole("ROLE_ADMIN");
                userRepository.save(admin);
                log.info("Created default admin '{}'/password 'admin123'", adminEmail);
            } else {
                log.info("Admin '{}' already exists", adminEmail);
            }
        }
    }

    private List<Category> seedCategories() {
        List<Category> created = new ArrayList<>();
        String[][] base = new String[][]{
                {"Beverages","beverages"},
                {"Snacks","snacks"},
                {"Desserts","desserts"},
                {"Pantry","pantry"}
        };
        for (String[] pair : base) {
            String name = pair[0];
            String slug = pair[1];
            categoryRepository.findBySlug(slug).ifPresentOrElse(created::add, () -> {
                Category c = new Category();
                c.setName(name);
                c.setSlug(slug);
                Category saved = categoryRepository.save(c);
                created.add(saved);
                log.info("Created category {}", name);
            });
        }
        return created;
    }

    private void seedProducts(List<Category> categories) {
        if (productRepository.count() > 0) {
            log.info("Products already present, skipping product seeding");
            return;
        }
        for (Category c : categories) {
            for (int i = 1; i <= 2; i++) {
                Product p = new Product();
                p.setId(UUID.randomUUID().toString());
                p.setName(c.getName() + " Sample " + i);
                p.setCategory(c);
                p.setPrice(new BigDecimal("4.99").add(new BigDecimal(i)));
                p.setStock(100);
                p.setWeight("250g");
                p.setShortDescription("Demo product for " + c.getName());
                p.setDescription("This is a sample product in the " + c.getName() + " category.");
                p.setImageUrl(null);
                productRepository.save(p);
                log.info("Created product {} in category {}", p.getName(), c.getName());
            }
        }
    }
}
