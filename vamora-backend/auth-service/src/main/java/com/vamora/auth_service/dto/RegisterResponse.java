package com.vamora.auth_service.dto;

public record RegisterResponse(
		    Long id,
		    String firstName,
		    String lastName,
		    String email,
		    String role,
		    String message
		) {}

