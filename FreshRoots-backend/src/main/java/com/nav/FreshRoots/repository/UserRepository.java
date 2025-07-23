package com.nav.FreshRoots.repository;

import com.nav.FreshRoots.model.Role;
import com.nav.FreshRoots.model.User;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends MongoRepository<User, String> {

    Optional<User> findByEmail(String email);
    List<User> findByRequestedSellerTrueAndRole(Role role);
    List<User> findByRole(Role role);
    @Query("SELECT u FROM User u WHERE u.role = 'SELLER'")
    List<User> findApprovedSellers();
}
