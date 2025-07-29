package com.nav.FreshRoots.controller;

import com.nav.FreshRoots.dto.OrderRequestDTO;
import com.nav.FreshRoots.model.Cart;
import com.nav.FreshRoots.model.Order;
import com.nav.FreshRoots.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

import org.springframework.security.core.Authentication;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    private String getEmailOrThrow(Authentication auth) {
        if (auth == null || !auth.isAuthenticated() || auth instanceof AnonymousAuthenticationToken) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Authentication required");
        }
        return auth.getName();
    }

    @GetMapping
    public ResponseEntity<Cart> getCart(Authentication authentication) {
        String userEmail = getEmailOrThrow(authentication);
        return ResponseEntity.ok(cartService.getCartByUserEmail(userEmail));
    }

    @PostMapping("/add")
    public ResponseEntity<Cart> addItemToCart(@RequestBody Map<String, Object> payload, Authentication authentication) {
        String userEmail = getEmailOrThrow(authentication);
        return ResponseEntity.ok(cartService.addItemToCart(userEmail, payload));
    }

    @PutMapping("/update")
    public ResponseEntity<Cart> updateItemQuantity(@RequestParam String productId,
                                                   @RequestParam int quantity,
                                                   Authentication authentication) {
        String userEmail = getEmailOrThrow(authentication);
        return ResponseEntity.ok(cartService.updateCartItemQuantity(userEmail, productId, quantity));
    }

    @DeleteMapping("/remove")
    public ResponseEntity<Cart> removeItem(@RequestParam String productId, Authentication authentication) {
        String userEmail = getEmailOrThrow(authentication);
        return ResponseEntity.ok(cartService.removeItemFromCart(userEmail, productId));
    }

    @DeleteMapping("/clear")
    public ResponseEntity<Cart> clearCart(Authentication authentication) {
        String userEmail = getEmailOrThrow(authentication);
        return ResponseEntity.ok(cartService.clearCart(userEmail));
    }

    @PostMapping("/checkout")
    public ResponseEntity<List<Order>> checkout(@RequestBody OrderRequestDTO orderRequest,
                                                Authentication authentication) {
        String userEmail = getEmailOrThrow(authentication);
        return ResponseEntity.ok(cartService.checkout(userEmail, orderRequest));
    }
}
