package com.example.demo.service;

import com.example.demo.dto.AIGenerateDescriptionDto;
import com.example.demo.dto.AIChatRequestDto;
import com.example.demo.dto.ProductDto;
import com.example.demo.entity.Product;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class AIService {

    private final OllamaService ollamaService;
    private final ProductRepository productRepository;
    private final ProductService productService;

    /**
     * Generate product description using AI
     */
    public String generateProductDescription(AIGenerateDescriptionDto dto) {
        String prompt = buildDescriptionPrompt(dto.getTitle(), dto.getBriefInfo());
        return ollamaService.generateText(prompt, false);
    }

    /**
     * AI Smart Search with semantic understanding
     */
    public List<ProductDto> aiSmartSearch(String query) {
        try {
            // Get all available products
            List<Product> allProducts = productRepository.findAllAvailableProducts();

            if (allProducts.isEmpty()) {
                return Collections.emptyList();
            }

            // Generate embedding for query
            double[] queryEmbedding = ollamaService.generateEmbedding(query);

            // Calculate similarity scores for each product
            Map<Product, Double> similarityScores = new HashMap<>();

            for (Product product : allProducts) {
                String productText = product.getTitle() + " " + (product.getDescription() != null ? product.getDescription() : "");
                double[] productEmbedding = ollamaService.generateEmbedding(productText);
                double similarity = ollamaService.calculateCosineSimilarity(queryEmbedding, productEmbedding);
                similarityScores.put(product, similarity);
            }

            // Sort by similarity score and return top results
            return similarityScores.entrySet().stream()
                    .filter(entry -> entry.getValue() > 0.3) // Filter low relevance
                    .sorted((a, b) -> Double.compare(b.getValue(), a.getValue()))
                    .map(Map.Entry::getKey)
                    .map(productService::mapToDto)
                    .collect(Collectors.toList());

        } catch (Exception e) {
            log.error("Error in AI smart search: {}", e.getMessage(), e);
            // Fallback to keyword search
            return productService.searchProducts(query);
        }
    }

    /**
     * AI Chat Assistant for product questions
     */
    public String answerProductQuestion(Long productId, AIChatRequestDto chatRequest) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

        String prompt = buildChatPrompt(product, chatRequest.getQuestion());
        return ollamaService.generateText(prompt, false);
    }

    /**
     * Build prompt for description generation
     */
    private String buildDescriptionPrompt(String title, String briefInfo) {
        return String.format("""
                Buatkan deskripsi produk marketplace yang menarik, profesional, dan meyakinkan berdasarkan informasi berikut:

                Nama Produk: %s
                Informasi Singkat: %s

                Deskripsi harus:
                - Lengkap dan detail
                - Menarik dan meyakinkan
                - Professional namun tetap santai
                - Fokus pada keunggulan produk
                - Maksimal 500 karakter

                Buatkan hanya deskripsi, tanpa penjelasan tambahan:
                """, title, briefInfo);
    }

    /**
     * Build prompt for chat assistant
     */
    private String buildChatPrompt(Product product, String question) {
        return String.format("""
                Kamu adalah assistant penjual yang membantu pembeli menjawab pertanyaan tentang produk.

                INFORMASI PRODUK:
                Nama: %s
                Harga: Rp. %s
                Deskripsi: %s
                Lokasi: %s

                PERTANYAAN PEMBELI:
                %s

                Jawab pertanyaan berdasarkan informasi produk di atas. Gaya bicara santai tapi profesional.
                Jika pertanyaan tidak berhubungan dengan produk, berikan saran yang relevan tapi tetap refer ke produk ini.
                Jangan mengubah informasi produk yang sudah diberikan.
                Jawab dalam bahasa yang sama dengan bahasa pertanyaan (Indonesia atau Inggris).

                Jawaban:
                """, product.getTitle(), product.getPrice(), 
                product.getDescription() != null ? product.getDescription() : "Tidak ada deskripsi",
                product.getLocation(), question);
    }
}
