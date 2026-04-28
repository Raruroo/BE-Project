package com.example.demo.controller;

import com.example.demo.dto.CreateProductDto;
import com.example.demo.entity.Product;
import com.example.demo.entity.User;
import com.example.demo.repository.ProductRepository;
import com.example.demo.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Optional;

@RestController
@RequestMapping("/seed")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"})
public class SeedDataController {

    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @PostMapping("/data")
    public ResponseEntity<String> seedData() {
        try {
            // Check if seller already exists with hashed password
            var existingSeller = userRepository.findByEmail("seller@example.com");
            if (existingSeller.isPresent()) {
                return ResponseEntity.ok("Data already seeded with hashed password");
            }

            // Create sample user/seller with hashed password
            User seller = User.builder()
                    .email("seller@example.com")
                    .password(passwordEncoder.encode("password123"))
                    .fullName("John Seller")
                    .phoneNumber("081234567890")
                    .address("Jl. Example No. 123")
                    .isActive(true)
                    .createdAt(LocalDateTime.now())
                    .updatedAt(LocalDateTime.now())
                    .build();
            userRepository.save(seller);

            // Sample products
            Product[] products = {
                Product.builder()
                        .title("iPhone 12 128GB")
                        .description("iPhone 12, 128GB, mulus 95%, battery health 87%. Tidak ada goresan, fullset original.")
                        .price(new BigDecimal("6500000"))
                        .location("Jakarta Pusat")
                        .seller(seller)
                        .imageUrl("/uploads/products/iphone12.jpg")
                        .isAvailable(true)
                        .createdAt(LocalDateTime.now())
                        .updatedAt(LocalDateTime.now())
                        .build(),

                Product.builder()
                        .title("ROG Gaming Laptop 17 inch")
                        .description("ROG Gaming Laptop dengan RTX 4070, Intel i9, 32GB RAM, 1TB SSD. Cocok untuk gaming dan editing. Masih dalam garansi resmi.")
                        .price(new BigDecimal("25000000"))
                        .location("Surabaya")
                        .seller(seller)
                        .imageUrl("/uploads/products/rog-laptop.jpg")
                        .isAvailable(true)
                        .createdAt(LocalDateTime.now())
                        .updatedAt(LocalDateTime.now())
                        .build(),

                Product.builder()
                        .title("Canon EOS R5 Mirrorless Camera")
                        .description("Kamera mirrorless Canon EOS R5 dengan sensor full frame 45MP, video 8K, autofocus dual pixel. Sempurna untuk fotografer profesional.")
                        .price(new BigDecimal("18000000"))
                        .location("Bandung")
                        .seller(seller)
                        .imageUrl("/uploads/products/canon-r5.jpg")
                        .isAvailable(true)
                        .createdAt(LocalDateTime.now())
                        .updatedAt(LocalDateTime.now())
                        .build(),

                Product.builder()
                        .title("Samsung Galaxy S24 Ultra")
                        .description("Samsung Galaxy S24 Ultra 512GB, kamera 200MP, layar AMOLED 6.8 inch, prosesor Snapdragon 8 Gen 3. Seperti baru, belum pernah jatuh.")
                        .price(new BigDecimal("16500000"))
                        .location("Yogyakarta")
                        .seller(seller)
                        .imageUrl("/uploads/products/s24-ultra.jpg")
                        .isAvailable(true)
                        .createdAt(LocalDateTime.now())
                        .updatedAt(LocalDateTime.now())
                        .build(),

                Product.builder()
                        .title("MacBook Pro 14 M3 Max")
                        .description("MacBook Pro 14 inch dengan chip M3 Max, 18GB unified memory, 512GB SSD. Sempurna untuk developer dan content creator.")
                        .price(new BigDecimal("28000000"))
                        .location("Tangerang")
                        .seller(seller)
                        .imageUrl("/uploads/products/macbook-pro.jpg")
                        .isAvailable(true)
                        .createdAt(LocalDateTime.now())
                        .updatedAt(LocalDateTime.now())
                        .build(),

                Product.builder()
                        .title("iPad Pro 12.9 WiFi + Cellular")
                        .description("iPad Pro 12.9 inch gen 6, 256GB, wifi dan cellular. Dengan Apple Pencil dan keyboard case protective.")
                        .price(new BigDecimal("14000000"))
                        .location("Medan")
                        .seller(seller)
                        .imageUrl("/uploads/products/ipad-pro.jpg")
                        .isAvailable(true)
                        .createdAt(LocalDateTime.now())
                        .updatedAt(LocalDateTime.now())
                        .build(),

                Product.builder()
                        .title("Sony WH-1000XM5 Headphones")
                        .description("Headphone nirkabel Sony dengan noise cancellation terbaik, battery 40 jam, sound quality premium. Mulus, original resmi.")
                        .price(new BigDecimal("4500000"))
                        .location("Bekasi")
                        .seller(seller)
                        .imageUrl("/uploads/products/sony-headphones.jpg")
                        .isAvailable(true)
                        .createdAt(LocalDateTime.now())
                        .updatedAt(LocalDateTime.now())
                        .build(),

                Product.builder()
                        .title("Dell XPS 13 Plus")
                        .description("Dell XPS 13 Plus ultrabook, Intel Core i7-1360P, 16GB RAM, 512GB SSD, layar OLED 3.5K. Super tipis dan ringan.")
                        .price(new BigDecimal("22000000"))
                        .location("Makassar")
                        .seller(seller)
                        .imageUrl("/uploads/products/dell-xps.jpg")
                        .isAvailable(true)
                        .createdAt(LocalDateTime.now())
                        .updatedAt(LocalDateTime.now())
                        .build()
            };

            for (Product product : products) {
                productRepository.save(product);
            }

            return ResponseEntity.ok("Successfully seeded " + products.length + " sample products");

        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Error seeding data: " + e.getMessage());
        }
    }
}
