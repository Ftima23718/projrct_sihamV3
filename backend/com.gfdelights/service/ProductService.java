package com.gfdelights.service;

import com.gfdelights.dto.product.ProductRequest;
import com.gfdelights.dto.product.ProductResponse;
import com.gfdelights.entity.Category;
import com.gfdelights.entity.Product;
import com.gfdelights.repository.CategoryRepository;
import com.gfdelights.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProductService {
    
    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    
    public List<ProductResponse> getAllProducts() {
        return productRepository.findAll().stream()
            .map(this::convertToResponse)
            .collect(Collectors.toList());
    }
    
    public ProductResponse getProductById(String id) {
        Product product = productRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Produit non trouvé"));
        return convertToResponse(product);
    }
    
    public ProductResponse createProduct(ProductRequest request) {
        Category category = categoryRepository.findById(request.getCategoryId())
            .orElseThrow(() -> new RuntimeException("Catégorie non trouvée"));
        
        Product product = new Product();
        product.setId(request.getId());
        product.setName(request.getName());
        product.setCategory(category);
        product.setPrice(request.getPrice());
        product.setStock(request.getStock());
        product.setWeight(request.getWeight());
        product.setShortDescription(request.getShortDescription());
        product.setDescription(request.getDescription());
        product.setImageUrl(request.getImageUrl());
        
        return convertToResponse(productRepository.save(product));
    }
    
    public ProductResponse updateProduct(String id, ProductRequest request) {
        Product product = productRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Produit non trouvé"));
        
        Category category = categoryRepository.findById(request.getCategoryId())
            .orElseThrow(() -> new RuntimeException("Catégorie non trouvée"));
        
        product.setName(request.getName());
        product.setCategory(category);
        product.setPrice(request.getPrice());
        product.setStock(request.getStock());
        product.setWeight(request.getWeight());
        product.setShortDescription(request.getShortDescription());
        product.setDescription(request.getDescription());
        product.setImageUrl(request.getImageUrl());
        
        return convertToResponse(productRepository.save(product));
    }
    
    public void deleteProduct(String id) {
        productRepository.deleteById(id);
    }
    
    public List<ProductResponse> getProductsByCategory(Long categoryId) {
        Category category = categoryRepository.findById(categoryId)
            .orElseThrow(() -> new RuntimeException("Catégorie non trouvée"));
        return productRepository.findByCategory(category).stream()
            .map(this::convertToResponse)
            .collect(Collectors.toList());
    }
    
    public List<ProductResponse> searchProducts(String keyword) {
        return productRepository.findByNameContainingIgnoreCase(keyword).stream()
            .map(this::convertToResponse)
            .collect(Collectors.toList());
    }
    
    private ProductResponse convertToResponse(Product product) {
        ProductResponse response = new ProductResponse();
        response.setId(product.getId());
        response.setName(product.getName());
        response.setCategoryName(product.getCategory() != null ? product.getCategory().getName() : null);
        response.setCategoryId(product.getCategory() != null ? product.getCategory().getId() : null);
        response.setPrice(product.getPrice());
        response.setStock(product.getStock());
        response.setWeight(product.getWeight());
        response.setShortDescription(product.getShortDescription());
        response.setDescription(product.getDescription());
        response.setImageUrl(product.getImageUrl());
        return response;
    }
}