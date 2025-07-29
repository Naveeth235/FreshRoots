package com.nav.FreshRoots.controller;

import com.nav.FreshRoots.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @GetMapping("/orders/{orderId}")
    public ResponseEntity<?> getOrderDetails(@PathVariable String orderId) {
        return ResponseEntity.ok(orderService.getOrderDetails(orderId));
    }

    @GetMapping("/orders")
    public ResponseEntity<?> getAllOrders() {
        return ResponseEntity.ok(orderService.getAllOrdersSummary());
    }

    @GetMapping("/seller/orders")
    @PreAuthorize("hasRole('SELLER')")
    public ResponseEntity<?> getSellerOrders(Authentication authentication) {
        String sellerEmail = authentication.getName(); // assuming email is username
        return ResponseEntity.ok(orderService.getOrdersForSeller(sellerEmail));
    }

    @PutMapping("/orders/{orderId}")
    @PreAuthorize("hasRole('SELLER')")
    public ResponseEntity<?> updateSellerOrderStatus(@PathVariable String orderId, @RequestBody Map<String, String> body, Authentication auth) {
        String newStatus = body.get("status");
        if (newStatus == null) {
            return ResponseEntity.badRequest().body("Status field is required");
        }

        String sellerEmail = auth.getName(); // Authenticated seller's email
        String result = orderService.updateOrderStatusForSeller(orderId, newStatus, sellerEmail);
        return ResponseEntity.ok(result);
    }

}
