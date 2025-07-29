package com.nav.FreshRoots.repository;

import com.nav.FreshRoots.model.Order;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import java.util.List;

public interface OrderRepository extends MongoRepository<Order, String> {

    @Query("{ 'items.product.sellerEmail': ?0 }")
    List<Order> findOrdersBySellerEmail(String sellerEmail);

}
