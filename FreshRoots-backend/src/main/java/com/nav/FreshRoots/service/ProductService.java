package com.nav.FreshRoots.service;

import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import com.nav.FreshRoots.dto.ProductDTO;
import com.nav.FreshRoots.model.Product;
import com.nav.FreshRoots.repository.ProductRepository;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ProductService {
    private final ProductRepository productRepository;
    private final Path rootLocation = Paths.get("frontend/public/uploads/product-images");

    @PostConstruct
    public void init() {
        try {
            Files.createDirectories(rootLocation);
        } catch (IOException e) {
            throw new RuntimeException("Could not initialize storage", e);
        }
    }

    public Product createProduct(ProductDTO productDTO, MultipartFile imageFile, String sellerEmail) {
        Product product = new Product();
        updateProductFromDTO(product, productDTO);
        product.setSellerEmail(sellerEmail);
        handleImageUpdate(product, imageFile);
        return productRepository.save(product);
    }

    public List<Product> searchProducts(String query) {
        return productRepository.searchProducts(query);
    }

    public Product updateProduct(String id, ProductDTO updateDTO, MultipartFile image, String requestingEmail) {
        Product existingProduct = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id " + id));

        // Verify the requesting user owns the product
        if (!existingProduct.getSellerEmail().equals(requestingEmail)) {
            throw new AccessDeniedException("You are not authorized to update this product");
        }

        updateProductFromDTO(existingProduct, updateDTO);
        handleImageUpdate(existingProduct, image);

        return productRepository.save(existingProduct);
    }

    public void deleteProduct(String id, String requestingEmail) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        // Verify the requesting user owns the product
        if (!product.getSellerEmail().equals(requestingEmail)) {
            throw new AccessDeniedException("You are not authorized to delete this product");
        }

        productRepository.delete(product);
    }

    private void updateProductFromDTO(Product product, ProductDTO dto) {
        product.setName(dto.getName());
        product.setDescription(dto.getDescription());
        product.setPrice(dto.getPrice());
        product.setCategory(dto.getCategory());
        product.setStock_quantity(dto.getStock_quantity());

        // Preserve seller email if it exists in DTO
        if (dto.getSellerEmail() != null) {
            product.setSellerEmail(dto.getSellerEmail());
        }
    }

    private void handleImageUpdate(Product product, MultipartFile imageFile) {
        if (imageFile != null && !imageFile.isEmpty()) {
            String imagePath = storeImage(imageFile);

            // Delete old image if exists
            if (product.getImagePath() != null) {
                deleteImage(product.getImagePath());
            }

            product.setImagePath(imagePath);
        }
    }

    private String storeImage(MultipartFile file) {
        try {
            String filename = StringUtils.cleanPath(
                    UUID.randomUUID() + "_" + file.getOriginalFilename()
            );

            Path destination = this.rootLocation.resolve(filename);
            Files.copy(file.getInputStream(), destination, StandardCopyOption.REPLACE_EXISTING);
            return "/uploads/product-images/" + filename;
        } catch (IOException e) {
            throw new RuntimeException("Failed to store file", e);
        }
    }

    private void deleteImage(String imagePath) {
        try {
            String filename = imagePath.replace("/uploads/product-images/", "");
            Path filePath = this.rootLocation.resolve(filename);
            Files.deleteIfExists(filePath);
        } catch (IOException e) {
            throw new RuntimeException("Failed to delete image file", e);
        }
    }
}