package com.vamora.auth_service.controller;



import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.vamora.auth_service.dto.LoginRequest;
import com.vamora.auth_service.dto.LoginResponse;
import com.vamora.auth_service.dto.RegisterRequest;
import com.vamora.auth_service.dto.RegisterResponse;
import com.vamora.auth_service.entity.User;
import com.vamora.auth_service.service.AuthService;
import com.vamora.auth_service.service.JwtService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final JwtService jwtService;

    public AuthController(AuthService authService, JwtService jwtService) {
        this.authService = authService;
        this.jwtService = jwtService;
    }

    @PostMapping("/register")
    public ResponseEntity<RegisterResponse> register(
            @Valid @RequestBody RegisterRequest request) {

        RegisterResponse response = authService.register(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }
    
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest request){
    	 User user = authService.verifyCredentials(request);
    	 String token = jwtService.generateToken(user);  	 
    	
    	
    	LoginResponse response= new LoginResponse
    			(
    			token,"Bearer",jwtService.getExpirationSeconds(),
    			user.getId(),user.getFirstName(),user.getLastName(),user.getEmail(),user.getRole().name());
    	 
    	 return ResponseEntity.ok(response);
    	 
    	
    }
}
