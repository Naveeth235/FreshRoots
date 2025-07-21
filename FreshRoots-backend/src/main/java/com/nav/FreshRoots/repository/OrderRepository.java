package com.nav.FreshRoots.repository;

import com.nav.FreshRoots.model.Order;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface OrderRepository extends MongoRepository<Order, String> {
}

