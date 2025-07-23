package com.nav.FreshRoots.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SellerRequestDTO {

    private String email;
    private String storeName;
    private String phone;
    private String description;

    public SellerRequestDTO(String email, String storeName, String phone, String description) {
        this.email = email;
        this.storeName = storeName;
        this.phone = phone;
        this.description = description;
    }
}
