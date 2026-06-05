package com.ecommerce.config;

import com.ecommerce.model.*;
import com.ecommerce.repository.CategoryRepository;
import com.ecommerce.repository.ProductRepository;
import com.ecommerce.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        // Create admin user
        if (!userRepository.existsByEmail("admin@shop.com")) {
            User admin = User.builder()
                    .name("Admin User")
                    .email("admin@shop.com")
                    .password(passwordEncoder.encode("admin123"))
                    .role(Role.ROLE_ADMIN)
                    .build();
            userRepository.save(admin);
            log.info("✅ Admin user created: admin@shop.com / admin123");
        }

        // Create demo user
        if (!userRepository.existsByEmail("john@example.com")) {
            User user = User.builder()
                    .name("John Doe")
                    .email("john@example.com")
                    .password(passwordEncoder.encode("user123"))
                    .role(Role.ROLE_USER)
                    .build();
            userRepository.save(user);
            log.info("✅ Demo user created: john@example.com / user123");
        }

        // Seed categories if empty
        if (categoryRepository.count() == 0) {
            Category electronics = categoryRepository.save(Category.builder().name("Electronics").description("Gadgets and electronic devices").build());
            Category clothing = categoryRepository.save(Category.builder().name("Clothing").description("Apparel and fashion").build());
            Category books = categoryRepository.save(Category.builder().name("Books").description("Books and educational material").build());
            Category home = categoryRepository.save(Category.builder().name("Home & Kitchen").description("Home appliances and kitchenware").build());
            Category sports = categoryRepository.save(Category.builder().name("Sports").description("Sports and fitness equipment").build());

            // Seed products
            productRepository.save(Product.builder().name("MacBook Pro 14\"").description("Apple MacBook Pro with M3 chip, 16GB RAM, 512GB SSD").price(1999.99).stockQuantity(25).imageUrl("https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400").category(electronics).active(true).build());
            productRepository.save(Product.builder().name("Sony WH-1000XM5").description("Industry-leading noise cancelling wireless headphones").price(349.99).stockQuantity(50).imageUrl("https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400").category(electronics).active(true).build());
            productRepository.save(Product.builder().name("iPhone 15 Pro").description("Apple iPhone 15 Pro with A17 Pro chip and titanium design").price(999.99).stockQuantity(40).imageUrl("https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400").category(electronics).active(true).build());
            productRepository.save(Product.builder().name("Samsung 4K Smart TV").description("65-inch 4K OLED Smart TV with HDR support").price(1299.99).stockQuantity(15).imageUrl("https://images.unsplash.com/photo-1593359677879-a4bb92f4e8e2?w=400").category(electronics).active(true).build());
            productRepository.save(Product.builder().name("Premium Cotton T-Shirt").description("Soft breathable 100% cotton t-shirt, multiple colors").price(29.99).stockQuantity(200).imageUrl("https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400").category(clothing).active(true).build());
            productRepository.save(Product.builder().name("Slim Fit Jeans").description("Classic slim fit denim jeans with stretch fabric").price(59.99).stockQuantity(150).imageUrl("https://images.unsplash.com/photo-1542272604-787c3835535d?w=400").category(clothing).active(true).build());
            productRepository.save(Product.builder().name("Clean Code").description("A handbook of agile software craftsmanship by Robert Martin").price(34.99).stockQuantity(100).imageUrl("https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400").category(books).active(true).build());
            productRepository.save(Product.builder().name("Spring Boot in Action").description("Building Spring Boot applications step by step").price(44.99).stockQuantity(75).imageUrl("https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400").category(books).active(true).build());
            productRepository.save(Product.builder().name("Nonstick Cookware Set").description("10-piece premium nonstick cookware set").price(149.99).stockQuantity(35).imageUrl("https://images.unsplash.com/photo-1584990347449-a2f6fb1e6e91?w=400").category(home).active(true).build());
            productRepository.save(Product.builder().name("Yoga Mat Premium").description("Eco-friendly non-slip yoga mat with alignment lines").price(49.99).stockQuantity(120).imageUrl("https://images.unsplash.com/photo-1601925228048-f5a7f78eff24?w=400").category(sports).active(true).build());
            productRepository.save(Product.builder().name("Adjustable Dumbbells").description("Space-saving adjustable dumbbells 5-50 lbs").price(299.99).stockQuantity(30).imageUrl("https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400").category(sports).active(true).build());

            log.info("✅ Sample categories and products seeded.");
        }
    }
}
