package com.nav.FreshRoots.controller;

import com.nav.FreshRoots.dto.SellerRequestDTO;
import com.nav.FreshRoots.model.Role;
import lombok.RequiredArgsConstructor;
import com.nav.FreshRoots.dto.UserDTO;
import com.nav.FreshRoots.dto.UserUpdateRequest;
import com.nav.FreshRoots.model.User;
import com.nav.FreshRoots.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/user")
@RequiredArgsConstructor
public class UserController {

    private final UserRepository userRepository;

    @GetMapping("/profile")
    public UserDTO getCurrentUser(@AuthenticationPrincipal UserDetails userDetails) {
        System.out.println("UserDetails: " + userDetails);
        if (userDetails == null) {
            throw new RuntimeException("User not authenticated");
        }

        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        return new UserDTO(
                user.getFirstName(),
                user.getLastName(),
                user.getEmail(),
                user.getAddress(),
                user.getPhoneNumber(),
                user.getStoreName()
        );
    }

    @PutMapping("/profile")
    public ResponseEntity<UserDTO> updateProfile(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody UserUpdateRequest updateRequest) {

        if (userDetails == null) {
            throw new RuntimeException("User not authenticated");
        }

        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (updateRequest.getFirstName() != null) {
            user.setFirstName(updateRequest.getFirstName());
        }

        if (updateRequest.getLastName() != null) {
            user.setLastName(updateRequest.getLastName());
        }

        if (updateRequest.getEmail() != null && !updateRequest.getEmail().equals(user.getEmail())) {
            if (userRepository.findByEmail(updateRequest.getEmail()).isPresent()) {
                throw new RuntimeException("Email already in use");
            }
            user.setEmail(updateRequest.getEmail());
        }

        if (updateRequest.getPhoneNumber() != null) {
            user.setPhoneNumber(updateRequest.getPhoneNumber());
        }

        if (updateRequest.getAddress() != null) {
            user.setAddress(updateRequest.getAddress());
        }

        if (updateRequest.getStoreName() != null) {
            user.setStoreName(updateRequest.getStoreName());
        }

        User updatedUser = userRepository.save(user);

        return ResponseEntity.ok(new UserDTO(
                updatedUser.getFirstName(),
                updatedUser.getLastName(),
                updatedUser.getEmail(),
                updatedUser.getAddress(),
                updatedUser.getPhoneNumber(),
                updatedUser.getStoreName()
        ));
    }

    @PostMapping("/apply-seller")
    public ResponseEntity<String> applyForSeller(@RequestBody SellerRequestDTO request) {

        return userRepository.findByEmail(request.getEmail())
                .map(user -> {
                    if (user.getRole() == Role.SELLER) {
                        return ResponseEntity.badRequest().body("Already a seller.");
                    }

                    user.setRequestedSeller(true);

                    user.setStoreName(request.getStoreName());

                    userRepository.save(user);

                    return ResponseEntity.ok("Seller request submitted for review.");
                })
                .orElse(ResponseEntity.notFound().build());
    }
}