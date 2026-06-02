package com.gfdelights.dto.product;

import lombok.Data;
import java.math.BigDecimal;

@Data
public class ProductRequest {
    private String id;
    private String name;
    private Long categoryId;
    private BigDecimal price;
    private Integer stock;
    private String weight;
    private String shortDescription;
    private String description;
    private String imageUrl;
}