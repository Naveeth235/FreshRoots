package com.nav.FreshRoots.repository;

import com.nav.FreshRoots.model.AdminEmail;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface AdminEmailRepository extends MongoRepository<AdminEmail, String> {
    boolean existsByEmail(String email);
}

