package com.example.water.controller;

import com.example.water.model.User;
import com.example.water.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final UserRepository userRepository;
    private final BCryptPasswordEncoder encoder;

    public AuthController(UserRepository userRepository, BCryptPasswordEncoder encoder) {
        this.userRepository = userRepository;
        this.encoder = encoder;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String,String> body) {
        String email = body.get("email");
        if (userRepository.findByEmail(email).isPresent()) {
            return ResponseEntity.badRequest().body(Map.of("error","Email already exists"));
        }
        User u = new User();
        u.setName(body.get("name"));
        u.setEmail(email);
        u.setPhone(body.get("phone"));
        u.setAddress(body.get("address"));
        u.setPassword(encoder.encode(body.get("password")));
        u.setRole("USER");
        u.setToken(UUID.randomUUID().toString());
        userRepository.save(u);
        return ResponseEntity.ok(Map.of("token", u.getToken()));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String,String> body) {
        String email = body.get("email");
        String pass = body.get("password");
        Optional<User> ou = userRepository.findByEmail(email);
        if (ou.isEmpty()) return ResponseEntity.status(401).body(Map.of("error","Invalid creds"));
        User u = ou.get();
        if (!encoder.matches(pass, u.getPassword())) return ResponseEntity.status(401).body(Map.of("error","Invalid creds"));
        if (u.getToken() == null || u.getToken().isEmpty()) u.setToken(UUID.randomUUID().toString());
        userRepository.save(u);
        return ResponseEntity.ok(Map.of("token", u.getToken(), "role", u.getRole()));
    }

}
