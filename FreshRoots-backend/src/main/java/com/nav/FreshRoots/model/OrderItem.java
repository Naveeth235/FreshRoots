package com.nav.FreshRoots.model;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class OrderItem {

    private String productId;
    private Product product;
    private double price;
    private int quantity;
    private double subtotal;

    public OrderItem() {
    }

    public OrderItem(String productId, Product product, double price, int quantity) {
        this.productId = productId;
        this.product = product;
        this.price = price;
        this.quantity = quantity;
        this.subtotal = price * quantity;
    }
}
