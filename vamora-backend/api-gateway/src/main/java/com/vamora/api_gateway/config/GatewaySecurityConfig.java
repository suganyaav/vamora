
package com.vamora.api_gateway.config;

import java.nio.charset.StandardCharsets;
import java.security.KeyFactory;
import java.security.interfaces.RSAPublicKey;
import java.security.spec.X509EncodedKeySpec;
import java.util.Base64;
import java.util.Collection;
import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.convert.converter.Converter;
import org.springframework.core.io.ClassPathResource;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AbstractAuthenticationToken;
import org.springframework.security.config.web.server.ServerHttpSecurity;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.oauth2.jose.jws.SignatureAlgorithm;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.NimbusReactiveJwtDecoder;
import org.springframework.security.oauth2.jwt.ReactiveJwtDecoder;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationToken;
import org.springframework.security.web.server.SecurityWebFilterChain;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.reactive.CorsConfigurationSource;
import org.springframework.web.cors.reactive.UrlBasedCorsConfigurationSource;

import reactor.core.publisher.Mono;

@Configuration
public class GatewaySecurityConfig {

    @Bean
    public ReactiveJwtDecoder jwtDecoder() throws Exception {

        ClassPathResource resource =
                new ClassPathResource("certs/public.pem");

        String publicPem;

        try (var inputStream = resource.getInputStream()) {
            publicPem = new String(
                    inputStream.readAllBytes(),
                    StandardCharsets.UTF_8
            );
        }

        String publicKeyContent = publicPem
                .replace("-----BEGIN PUBLIC KEY-----", "")
                .replace("-----END PUBLIC KEY-----", "")
                .replaceAll("\\s", "");

        byte[] decodedKey = Base64.getDecoder()
                .decode(publicKeyContent);

        KeyFactory keyFactory = KeyFactory.getInstance("RSA");

        RSAPublicKey publicKey = (RSAPublicKey) keyFactory.generatePublic(
                new X509EncodedKeySpec(decodedKey)
        );

        return NimbusReactiveJwtDecoder
                .withPublicKey(publicKey)
                .signatureAlgorithm(SignatureAlgorithm.RS256)
                .build();
    }

    @Bean
    public SecurityWebFilterChain securityWebFilterChain(
            ServerHttpSecurity http) {

        return http
                .csrf(csrf -> csrf.disable())
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
				.authorizeExchange(exchange -> exchange
				    .pathMatchers(
				        "/api/auth/register",
				        "/api/auth/login"
				    ).permitAll()
				    
				    .pathMatchers("/actuator/health", "/actuator/info")
				    .permitAll()

				    .pathMatchers("/api/admin/**")
				    .hasRole("ADMIN")
				
				    .pathMatchers(HttpMethod.GET, "/api/products/**")
				    .permitAll()
				
				    .pathMatchers(HttpMethod.POST, "/api/products/**")
				    .hasRole("ADMIN")
				
				    .pathMatchers(HttpMethod.PUT, "/api/products/**")
				    .hasRole("ADMIN")
				
				    .pathMatchers(HttpMethod.DELETE, "/api/products/**")
				    .hasRole("ADMIN")
				
				    .anyExchange().authenticated()
				)

                .oauth2ResourceServer(oauth2 ->
                        oauth2.jwt(jwt -> 
                        	jwt.jwtAuthenticationConverter(
                                jwtAuthenticationConverter())
                        	)
                )
                .build();
    }
    @Bean
    public Converter<Jwt, Mono<AbstractAuthenticationToken>>
            jwtAuthenticationConverter() {

        return jwt -> {

            List<String> roles = jwt.getClaimAsStringList("roles");

            Collection<SimpleGrantedAuthority> authorities =
                    roles == null
                            ? List.of()
                            : roles.stream()
                                    .map(SimpleGrantedAuthority::new)
                                    .toList();

            return Mono.just(
                    new JwtAuthenticationToken(jwt, authorities)
            );
        };
    }
    

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration = new CorsConfiguration();

        configuration.setAllowedOrigins(
            List.of("http://localhost:4200")
        );

        configuration.setAllowedMethods(
            List.of("GET", "POST", "PUT", "DELETE", "OPTIONS")
        );

        configuration.setAllowedHeaders(
            List.of("Authorization", "Content-Type")
        );

        configuration.setAllowCredentials(false);

        UrlBasedCorsConfigurationSource source =
            new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration("/**", configuration);

        return source;
    }

}
