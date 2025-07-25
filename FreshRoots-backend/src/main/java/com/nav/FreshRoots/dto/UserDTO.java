package com.nav.FreshRoots.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserDTO {
    private String firstName;
    private String lastName;
    private String email;
    private String address;
    private String phoneNumber;
    private String storeName;

    public UserDTO(String firstName, String lastName, String email, String address, String phoneNumber, String storeName) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.address = address;
        this.phoneNumber = phoneNumber;
        this.storeName = storeName;
    }
}
