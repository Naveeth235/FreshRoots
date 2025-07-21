package com.nav.FreshRoots.model;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "admin_emails")
@Getter
@Setter
@NoArgsConstructor
public class AdminEmail {

    @Id
    private String email;

    public AdminEmail(String email) {
        this.email = email;
    }
}
