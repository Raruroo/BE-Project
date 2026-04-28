package com.example.demo.controller;

import com.example.demo.dto.*;
import com.example.demo.service.ProductService;
import com.example.demo.service.AIService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/products")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"})
public class ProductController {

    private final ProductService productService;
    private final AIService aiService;
    private static final String UPLOAD_DIR = "uploads/products/";

    @PostMapping
    public ResponseEntity<ProductDto> createProduct(
            @RequestParam("title") String title,
            @RequestParam("description") String description,
            @RequestParam("price") String price,
            @RequestParam("location") String location,
            @RequestParam(value = "image", required = false) MultipartFile image,
            Authentication authentication) throws IOException {

        String imageUrl = null;
        if (image != null && !image.isEmpty()) {
            imageUrl = saveProductImage(image);
        }

        CreateProductDto dto = CreateProductDto.builder()
                .title(title)
                .description(description)
                .price(java.math.BigDecimal.valueOf(Double.parseDouble(price)))
                .location(location)
                .build();

        ProductDto product = productService.createProduct(authentication.getName(), dto, imageUrl);
        return new ResponseEntity<>(product, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<ProductDto>> getAllProducts() {
        List<ProductDto> products = productService.getAllAvailableProducts();
        return ResponseEntity.ok(products);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProductDto> getProductById(@PathVariable Long id) {
        ProductDto product = productService.getProductById(id);
        return ResponseEntity.ok(product);
    }

    @GetMapping("/search")
    public ResponseEntity<List<ProductDto>> searchProducts(@RequestParam String keyword) {
        List<ProductDto> products = productService.searchProducts(keyword);
        return ResponseEntity.ok(products);
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<ProductDto>> getUserProducts(@PathVariable Long userId) {
        List<ProductDto> products = productService.getProductsByUserId(userId);
        return ResponseEntity.ok(products);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ProductDto> updateProduct(
            @PathVariable Long id,
            @RequestParam("title") String title,
            @RequestParam("description") String description,
            @RequestParam("price") String price,
            @RequestParam("location") String location,
            @RequestParam(value = "image", required = false) MultipartFile image,
            Authentication authentication) throws IOException {

        String imageUrl = null;
        if (image != null && !image.isEmpty()) {
            imageUrl = saveProductImage(image);
        }

        CreateProductDto dto = CreateProductDto.builder()
                .title(title)
                .description(description)
                .price(java.math.BigDecimal.valueOf(Double.parseDouble(price)))
                .location(location)
                .build();

        ProductDto product = productService.updateProduct(id, authentication.getName(), dto, imageUrl);
        return ResponseEntity.ok(product);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long id, Authentication authentication) {
        productService.deleteProduct(id, authentication.getName());
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{id}/sold")
    public ResponseEntity<Void> markAsSold(@PathVariable Long id, Authentication authentication) {
        productService.markAsSold(id, authentication.getName());
        return ResponseEntity.ok().build();
    }
// ===== AI ENDPOINTS =====

    @PostMapping("/ai/generate-description")
    public ResponseEntity<AIGenerateDescriptionResponseDto> generateDescription(
            @RequestBody AIGenerateDescriptionDto request) {
        try {
            String description = aiService.generateProductDescription(request);
            return ResponseEntity.ok(AIGenerateDescriptionResponseDto.builder()
                    .description(description)
                    .build());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/search/ai")
    public ResponseEntity<List<ProductDto>> aiSmartSearch(@RequestParam String query) {
        try {
            List<ProductDto> products = aiService.aiSmartSearch(query);
            return ResponseEntity.ok(products);
        } catch (Exception e) {
            // Fallback to regular search
            List<ProductDto> products = productService.searchProducts(query);
            return ResponseEntity.ok(products);
        }
    }

    @PostMapping("/{id}/chat")
    public ResponseEntity<AIChatResponseDto> chatWithAI(
            @PathVariable Long id,
            @RequestBody AIChatRequestDto request) {
        try {
            String answer = aiService.answerProductQuestion(id, request);
            return ResponseEntity.ok(AIChatResponseDto.builder()
                    .answer(answer)
                    .build());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    
    private String saveProductImage(MultipartFile file) throws IOException {
        Files.createDirectories(Paths.get(UPLOAD_DIR));
        String filename = UUID.randomUUID().toString() + "_" + file.getOriginalFilename();
        Path filepath = Paths.get(UPLOAD_DIR + filename);
        Files.write(filepath, file.getBytes());
        return "/uploads/products/" + filename;
    }
}
