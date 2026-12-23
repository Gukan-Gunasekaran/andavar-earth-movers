
package com.introvertz_solution.Vehicle_rental_management.controller;

import com.introvertz_solution.Vehicle_rental_management.entity.Users;
import com.introvertz_solution.Vehicle_rental_management.repository.UserRepo;
import com.introvertz_solution.Vehicle_rental_management.security.JwtService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;

import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins ={"http://localhost:5173","https://andavar-earth-movers.vercel.app"})
public class AuthController {

    private final UserRepo userRepo;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public AuthController(
            UserRepo userRepo,
            AuthenticationManager authenticationManager,
            JwtService jwtService) {

        this.userRepo = userRepo;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
    }

    // LOGIN - Generate JWT
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {

        try {

            Authentication authentication =
                    authenticationManager.authenticate(
                            new UsernamePasswordAuthenticationToken(
                                    request.username(),
                                    request.password()
                            )
                    );

            String token =
                    jwtService.generateToken(authentication.getName());

            Users user = userRepo.findByUsername(authentication.getName())
                    .orElseThrow(() ->
                            new RuntimeException("User not found"));

            List<String> roles = authentication.getAuthorities()
                    .stream()
                    .map(GrantedAuthority::getAuthority)
                    .toList();

            return ResponseEntity.ok(
                    Map.of(
                            "token", token,
                            "username", authentication.getName(),
                            "name", user.getName(),
                            "roles", roles
                    )
            );

        } catch (BadCredentialsException ex) {

            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("message", "Invalid username or password"));
        }
    }

    // GET CURRENT USER
    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(
            Authentication authentication) {

        if (authentication == null ||
                !authentication.isAuthenticated() ||
                authentication instanceof AnonymousAuthenticationToken) {

            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .build();
        }

        Users user = userRepo.findByUsername(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<String> roles = authentication.getAuthorities()
                .stream()
                .map(GrantedAuthority::getAuthority)
                .toList();

        return ResponseEntity.ok(
                Map.of(
                        "username", authentication.getName(),
                        "name", user.getName(),
                        "roles", roles
                )
        );
    }

    public record LoginRequest(
            String username,
            String password
    ) {}
}
