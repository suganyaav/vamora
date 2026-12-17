package com.vamora.product_service.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import com.vamora.product_service.dto.ProductResponse;
import com.vamora.product_service.entity.Product;

public interface ProductRepository extends JpaRepository<Product, Long>{

	
	Optional<Product> findBySku(String sku);
	
	
	boolean existsBySku(String sku);
	
	List<Product> findAll() ;

	List<Product>  findByCategoryIgnoreCase (String category);
	
	//Page<Product> findByCategoryIgnoreCase(String category, Pageable pageable);}
}

