package com.nav.FreshRoots.repository;

import com.nav.FreshRoots.model.Role;
import com.nav.FreshRoots.model.User;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends MongoRepository<User, String> {

    Optional<User> findByEmail(String email);
    List<User> findByRequestedSellerTrueAndRole(Role role);
}
