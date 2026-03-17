package com.example.water.service;

import com.example.water.model.User;
import com.example.water.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {
    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public Optional<User> findByToken(String token) {
        return userRepository.findByToken(token == null ? "" : token);
    }

    public User save(User u) { return userRepository.save(u); }
}
