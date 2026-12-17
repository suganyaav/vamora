
package com.vamora.product_service.service;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.vamora.product_service.dto.ProductRequest;
import com.vamora.product_service.dto.ProductResponse;
import com.vamora.product_service.entity.Product;
import com.vamora.product_service.exception.ProductAlreadyExistsException;
import com.vamora.product_service.exception.ProductNotFoundException;
import com.vamora.product_service.repository.ProductRepository;

@Service
@Transactional
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public ProductResponse createProduct(ProductRequest request) {
    	if (productRepository.existsBySku(request.sku())) {
    	    throw new ProductAlreadyExistsException(
    	        "Product already exists with SKU: " + request.sku()
    	    );
    	}
        Product product = new Product();

        product.setSku(request.sku());
        product.setName(request.name());
        product.setDescription(request.description());
        product.setPrice(request.price());
        product.setCategory(request.category());
        product.setBrand(request.brand());
        product.setStockQuantity(request.stockQuantity());

        Product savedProduct = productRepository.save(product);

        return mapToResponse(savedProduct);
    }

  /*  @Transactional(readOnly = true)
    public List<ProductResponse> getAllProducts() {

        return productRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }*/
    @Transactional(readOnly = true)
    public Page<ProductResponse> getAllProducts(Pageable pageable) {

        return productRepository.findAll(pageable)
                .map(this::mapToResponse);
    }

    @Transactional(readOnly = true)
    public ProductResponse getProductById(Long id) {

        Product product = productRepository.findById(id)
                .orElseThrow(() ->
                        new ProductNotFoundException(
                                "Product not found with ID: " + id
                        )
                );

        return mapToResponse(product);
    }

    private ProductResponse mapToResponse(Product product) {

        return new ProductResponse(
                product.getId(),
                product.getSku(),
                product.getName(),
                product.getDescription(),
                product.getPrice(),
                product.getCategory(),
                product.getBrand(),
                product.getStockQuantity(),
                product.isActive(),
                product.getCreatedAt(),
                product.getUpdatedAt(),
                product.getImageUrl()
        );
    }
    

public ProductResponse updateProduct(Long id, ProductRequest request) {

    Product product = productRepository.findById(id)
            .orElseThrow(() ->
                    new ProductNotFoundException(
                            "Product not found with ID: " + id
                    )
            );

    productRepository.findBySku(request.sku())
            .filter(existingProduct -> !existingProduct.getId().equals(id))
            .ifPresent(existingProduct -> {
                throw new ProductAlreadyExistsException(
                        "Product already exists with SKU: " + request.sku()
                );
            });

    product.setSku(request.sku());
    product.setName(request.name());
    product.setDescription(request.description());
    product.setPrice(request.price());
    product.setCategory(request.category());
    product.setBrand(request.brand());
    product.setStockQuantity(request.stockQuantity());

    Product updatedProduct = productRepository.save(product);

    return mapToResponse(updatedProduct);
}

public void deleteProduct(Long id) {

    Product product = productRepository.findById(id)
            .orElseThrow(() ->
                    new ProductNotFoundException(
                            "Product not found with ID: " + id
                    )
            );

    productRepository.delete(product);
}
	@Transactional(readOnly = true)
	public List<ProductResponse> getAllProductsByCategory( String category) {

    return productRepository.findByCategoryIgnoreCase(category)
            .stream()
            .map(this::mapToResponse)
            .toList();
}

/*public Page<ProductResponse> getAllProductsByCategory(
        String category,
        Pageable pageable) {

    return productRepository
            .findByCategoryIgnoreCase(category, pageable)
            .map(this::mapToResponse);
}*/


}
