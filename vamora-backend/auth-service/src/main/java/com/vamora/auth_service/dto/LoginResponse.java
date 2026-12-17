package com.vamora.auth_service.dto;

public record LoginResponse(
		  String accessToken,
		    String tokenType,
		    long expiresIn,
		    Long userId,
		    String firstName,
		    String lastName,
		    String email,
		    String role) {}
