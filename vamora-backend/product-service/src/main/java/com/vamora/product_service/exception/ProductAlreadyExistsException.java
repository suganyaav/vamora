package com.vamora.product_service.exception;

public class ProductAlreadyExistsException extends RuntimeException {
	
	
	public ProductAlreadyExistsException (String messages) {
		
		super(messages);
	}

}
