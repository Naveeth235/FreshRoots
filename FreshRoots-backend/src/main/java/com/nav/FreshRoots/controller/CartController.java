package com.nav.FreshRoots.controller;

import com.nav.FreshRoots.service.CartService;
import com.nav.FreshRoots.model.Cart;
import com.nav.FreshRoots.model.Order;
import com.nav.FreshRoots.dto.OrderRequestDTO;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/cart")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    @GetMapping("/{id}")
    public ResponseEntity<Cart> getCart(@PathVariable String id) {
        return ResponseEntity.ok(cartService.getCart(id));
    }

    @PostMapping
    public ResponseEntity<Cart> createCart() {
        return ResponseEntity.ok(cartService.createCart());
    }

    @PostMapping("/{cartId}/items")
    public ResponseEntity<Cart> addItemToCart(
            @PathVariable String cartId,
            @RequestBody Map<String, Object> payload) {
        return ResponseEntity.ok(cartService.addItemToCart(cartId, payload));
    }

    @PutMapping("/{cartId}/items/{productId}")
    public ResponseEntity<Cart> updateCartItemQuantity(
            @PathVariable String cartId,
            @PathVariable String productId,
            @RequestBody Map<String, Integer> payload) {
        return ResponseEntity.ok(cartService.updateCartItemQuantity(cartId, productId, payload.get("quantity")));
    }

    @DeleteMapping("/{cartId}/items/{productId}")
    public ResponseEntity<Cart> removeItemFromCart(
            @PathVariable String cartId,
            @PathVariable String productId) {
        return ResponseEntity.ok(cartService.removeItemFromCart(cartId, productId));
    }

    @DeleteMapping("/{cartId}")
    public ResponseEntity<Cart> clearCart(@PathVariable String cartId) {
        return ResponseEntity.ok(cartService.clearCart(cartId));
    }

    @PostMapping("/{cartId}/checkout")
    public ResponseEntity<Order> checkout(
            @PathVariable String cartId,
            @RequestBody OrderRequestDTO orderRequest) {
        return new ResponseEntity<>(cartService.checkout(cartId, orderRequest), HttpStatus.CREATED);
    }
}
