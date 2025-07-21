package com.nav.FreshRoots.model;

import lombok.Getter;
import lombok.Setter;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDate;

@Getter
@Setter
@Document(collection = "promo_codes")
public class PromoCode {

    @Id
    private String id;

    private String code;
    private String title;
    private String description;
    private int discountPercentage;
    private LocalDate startDate;
    private LocalDate endDate;
    private boolean active;

}
