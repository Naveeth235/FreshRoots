package com.nav.FreshRoots.controller;

import com.nav.FreshRoots.model.Role;
import com.nav.FreshRoots.model.User;
import com.nav.FreshRoots.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import com.nav.FreshRoots.model.AdminEmail;
import com.nav.FreshRoots.repository.AdminEmailRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin")
@RequiredArgsConstructor
public class AdminController {

    private final AdminEmailRepository adminEmailRepository;
    private final UserRepository userRepository;

    @GetMapping("/pending-sellers")
    public ResponseEntity<List<User>> getPendingSellerRequests() {
        List<User> pending = userRepository.findByRequestedSellerTrueAndRole(Role.USER);
        return ResponseEntity.ok(pending);
    }

    @PutMapping("/approve-seller/{userId}")
    public ResponseEntity<String> approveSeller(@PathVariable String userId) {
        return userRepository.findById(userId)
                .map(user -> {
                    if (!user.isRequestedSeller()) {
                        return ResponseEntity.badRequest().body("No seller request found.");
                    }
                    user.setRole(Role.SELLER);
                    user.setRequestedSeller(false);
                    userRepository.save(user);
                    return ResponseEntity.ok("Seller approved.");
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/approved-sellers")
    public ResponseEntity<List<User>> getApprovedSellers() {
        List<User> sellers = userRepository.findByRole(Role.SELLER);
        return ResponseEntity.ok(sellers);
    }

    @PostMapping("/emails")
    public ResponseEntity<?> addAdminEmail(@RequestBody String email) {
        AdminEmail adminEmail = new AdminEmail(email);
        adminEmailRepository.save(adminEmail);
        return ResponseEntity.ok().build();
    }
}
