package com.auth.rbac_backend.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
@Tag(name = "Protected Endpoints")
public class ApiController {

    @GetMapping("/public")
    @Operation(summary = "Public endpoint - no auth needed")
    public ResponseEntity<String> publicEndpoint() {
        return ResponseEntity.ok("This is public content");
    }

    @GetMapping("/user")
    @Operation(summary = "User endpoint - USER or ADMIN role required")
    @SecurityRequirement(name = "bearerAuth")
    public ResponseEntity<String> userEndpoint() {
        return ResponseEntity.ok("Welcome! You have USER access.");
    }

    @GetMapping("/admin")
    @Operation(summary = "Admin endpoint - ADMIN role only")
    @SecurityRequirement(name = "bearerAuth")
    public ResponseEntity<String> adminEndpoint() {
        return ResponseEntity.ok("Welcome Admin! You have full access.");
    }
}