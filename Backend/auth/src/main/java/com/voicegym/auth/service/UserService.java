package com.voicegym.auth.service;

import com.voicegym.auth.dto.LoginRequest;
import com.voicegym.auth.dto.RegisterRequest;
import com.voicegym.auth.entity.User;
import com.voicegym.auth.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    // REGISTER
    public void register(RegisterRequest request) {

        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists");
        }

        User user = User.builder()
                .email(request.getEmail())
                .password(request.getPassword()) // ⚠️ PLAIN TEXT
                .build();

        userRepository.save(user);
    }

    // LOGIN
    public void login(LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!user.getPassword().equals(request.getPassword())) {
            throw new RuntimeException("Invalid password");
        }
    }
}
