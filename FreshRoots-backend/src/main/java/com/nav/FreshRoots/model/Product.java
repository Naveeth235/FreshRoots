package com.nav.FreshRoots.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "products")
public class Product {

    @Id
    private String id;

    private String name;
    private String description;
    private double price;
    private String category;
    private double stock_quantity;

    private String imagePath;

    private ProductStatus status = ProductStatus.AVAILABLE;

    private String sellerEmail;
    private String storeName;

    public Product(String name, String description, double price, String category, int stockQuantity) {
        this.name = name;
        this.description = description;
        this.price = price;
        this.category = category;
        this.stock_quantity = stockQuantity;
    }
}
