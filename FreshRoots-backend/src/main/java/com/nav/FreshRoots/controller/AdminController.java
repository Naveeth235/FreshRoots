package com.nav.FreshRoots.controller;

import lombok.RequiredArgsConstructor;
import com.nav.FreshRoots.model.AdminEmail;
import com.nav.FreshRoots.repository.AdminEmailRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/admin")
@RequiredArgsConstructor
public class AdminController {

    private final AdminEmailRepository adminEmailRepository;

    @PostMapping("/emails")
    public ResponseEntity<?> addAdminEmail(@RequestBody String email) {
        AdminEmail adminEmail = new AdminEmail(email);
        adminEmailRepository.save(adminEmail);
        return ResponseEntity.ok().build();
    }
}

