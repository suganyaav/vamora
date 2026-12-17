
package com.vamora.product_service.controller;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.vamora.product_service.dto.ProductRequest;
import com.vamora.product_service.dto.ProductResponse;
import com.vamora.product_service.service.ProductService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/products")
public class ProductController {

	private final ProductService productService;

	public ProductController(ProductService productService) {
		this.productService = productService;
	}

	// Create product
	@PostMapping
	@ResponseStatus(HttpStatus.CREATED)
	public ProductResponse createProduct(@Valid @RequestBody ProductRequest request) {

		return productService.createProduct(request);
	}

	// Get all products
	/*
	 * @GetMapping public List<ProductResponse> getAllProducts() {
	 * 
	 * return productService.getAllProducts(); }
	 */

	@GetMapping
	public Page<ProductResponse> getAllProducts(
			@PageableDefault(size = 10, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {

		return productService.getAllProducts(pageable);
	}
	
	@GetMapping("/category/{category}")
	public List<ProductResponse> getAllProductsByCategory( @PathVariable String category){
		//	@PageableDefault(size = 10, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {

		return productService.getAllProductsByCategory(category);
	}

	// Get product by ID
	@GetMapping("/{id}")
	public ProductResponse getProductById(@PathVariable Long id) {

		return productService.getProductById(id);
	}

	@PutMapping("/{id}")
	public ProductResponse updateProduct(@PathVariable Long id, @Valid @RequestBody ProductRequest request) {

		return productService.updateProduct(id, request);
	}

	@DeleteMapping("/{id}")
	@ResponseStatus(HttpStatus.NO_CONTENT)
	public void deleteProduct(@PathVariable Long id) {
		productService.deleteProduct(id);
	}

}
