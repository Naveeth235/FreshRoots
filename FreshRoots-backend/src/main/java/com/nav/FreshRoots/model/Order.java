package com.nav.FreshRoots.model;

import lombok.Getter;
import lombok.Setter;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
@Document(collection = "orders")
public class Order {

    @Id
    private String id;

    private String fullName;
    private String address;
    private String phone;
    private String email;
    private String deliveryMethod;
    private String paymentMethod;
    private String status = "PENDING";

    private Double totalPrice;

    private List<OrderItem> items = new ArrayList<>();

    private LocalDateTime createdAt = LocalDateTime.now();

    private String sellerEmail;

    public Order() {
    }

}
