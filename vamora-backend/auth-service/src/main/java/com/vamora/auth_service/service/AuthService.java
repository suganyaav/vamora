package com.vamora.auth_service.service;


import java.util.Locale;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.vamora.auth_service.dto.LoginRequest;
import com.vamora.auth_service.dto.RegisterRequest;
import com.vamora.auth_service.dto.RegisterResponse;
import com.vamora.auth_service.entity.Role;
import com.vamora.auth_service.entity.User;
import com.vamora.auth_service.exception.EmailAlreadyExistsException;
import com.vamora.auth_service.exception.InvalidCredentialsException;
import com.vamora.auth_service.repository.UserRepository;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public RegisterResponse register(RegisterRequest request) {

        String normalizedEmail = request.email()
                .trim()
                .toLowerCase(Locale.ROOT);

        if (userRepository.existsByEmail(normalizedEmail)) {
        //    throw new IllegalArgumentException("Email is already registered");
            throw new EmailAlreadyExistsException("Email is already registered");
        }

        User user = new User();

        user.setFirstName(request.firstName().trim());
        user.setLastName(
                request.lastName() == null ? null : request.lastName().trim()
        );
        user.setEmail(normalizedEmail);

        // Never store the plain-text password.
        user.setPassword(passwordEncoder.encode(request.password()));

        // Public registration always creates a CUSTOMER.
        user.setRole(Role.CUSTOMER);
        user.setEnabled(true);

        User savedUser = userRepository.save(user);

        return new RegisterResponse(
                savedUser.getId(),
                savedUser.getFirstName(),
                savedUser.getLastName(),
                savedUser.getEmail(),
                savedUser.getRole().name(),
                "Registration successful"
        );
    }
    public User verifyCredentials(LoginRequest request) {

        String normalizedEmail = request.email()
                .trim()
                .toLowerCase(Locale.ROOT);

        User user = userRepository.findByEmail(normalizedEmail)
                .orElseThrow(() -> new InvalidCredentialsException(
                        "Invalid email or password"
                ));

        if (!passwordEncoder.matches(request.password(), user.getPassword())) {
            throw new InvalidCredentialsException(
                    "Invalid email or password"
            );
        }

        if (!user.isEnabled()) {
            throw new InvalidCredentialsException(
                    "Invalid email or password"
            );
        }

        return user;
    }
}