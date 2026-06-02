package com.gfdelights.dto.user;

import lombok.Data;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AddressDto {
    private Long id;
    private String label;
    private String street;
    private String city;
    private String zipCode;
    private String country;
    private Boolean isDefault;
}