package com.nav.FreshRoots.model;

import lombok.Getter;
import lombok.Setter;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
@Document(collection = "carts")
public class Cart {

    @Id
    private String id;

    private String userEmail;

    private List<CartItem> items = new ArrayList<>();

    private double totalPrice;
    private double discountedTotalPrice = 0.0;

    public Cart() {
        this.totalPrice = 0.0;
        this.discountedTotalPrice = 0.0;
    }

    public void addItem(CartItem item) {
        for (CartItem existingItem : this.items) {
            if (existingItem.getProduct().getId().equals(item.getProduct().getId())) {
                existingItem.setQuantity(existingItem.getQuantity() + item.getQuantity());
                recalculateTotalPrice();
                return;
            }
        }

        this.items.add(item);
        recalculateTotalPrice();
    }

    public void updateItemQuantity(String productId, int quantity) {
        for (CartItem item : this.items) {
            if (item.getProduct().getId().equals(productId)) {
                item.setQuantity(quantity);
                recalculateTotalPrice();
                return;
            }
        }
    }

    public void removeItem(String productId) {
        this.items.removeIf(item -> item.getProduct().getId().equals(productId));
        recalculateTotalPrice();
    }

    public void clear() {
        this.items.clear();
        this.totalPrice = 0.0;
        this.discountedTotalPrice = 0.0;
    }

    private void recalculateTotalPrice() {
        this.totalPrice = 0.0;
        for (CartItem item : this.items) {
            this.totalPrice += item.getSubtotal();
        }
    }
}
