package com.gfdelights.dto.product;

import lombok.Data;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ProductResponse {
    private String id;
    private String name;
    private String categoryName;
    private Long categoryId;
    private BigDecimal price;
    private Integer stock;
    private String weight;
    private String shortDescription;
    private String description;
    private String imageUrl;
}