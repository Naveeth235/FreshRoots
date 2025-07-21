package com.nav.FreshRoots.model;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CartItem {

    private String productId;
    private Product product;
    private double price;
    private int quantity;

    public CartItem() {
        this.quantity = 1;
    }

    public CartItem(Product product, int quantity) {
        this.product = product;
        this.productId = product.getId();
        this.price = product.getPrice();
        this.quantity = quantity;
    }

    public double getSubtotal() {
        return price * quantity;
    }
}
