package com.example.water.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class RootController {

    @GetMapping("/")
    public ResponseEntity<?> root() {
        // Return a simple health check response
        return ResponseEntity.ok(Map.of("status", "running", "service", "Water Online API"));
    }
}
