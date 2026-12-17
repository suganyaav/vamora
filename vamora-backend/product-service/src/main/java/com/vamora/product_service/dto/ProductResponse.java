package com.vamora.product_service.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record ProductResponse(
        Long id,
        String sku,
        String name,
        String description,
        BigDecimal price,
        String category,
        String brand,
        Integer stockQuantity,
        boolean active,
        LocalDateTime createdAt,
        LocalDateTime updatedAt,
        String imageUrl
        
) {}

