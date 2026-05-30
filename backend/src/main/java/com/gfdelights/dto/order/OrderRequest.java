package com.gfdelights.dto.order;

import lombok.Data;

import java.util.List;

@Data
public class OrderRequest {
    private List<OrderItemRequest> items;
    private String shippingStreet;
    private String shippingCity;
    private String shippingPostalCode;
    private String shippingCountry;

    @Data
    public static class OrderItemRequest {
        private Long productId;
        private Integer quantity;
    }
}
