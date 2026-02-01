package com.voicegym.auth.service;

import com.voicegym.auth.dto.RegisterRequest;
import com.voicegym.auth.entity.Role;
import com.voicegym.auth.entity.User;
import com.voicegym.auth.exception.EmailAlreadyExistsException;
import com.voicegym.auth.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public User registerUser(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new EmailAlreadyExistsException("Email already used");
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword())); // ✅ BCrypt
        user.setRole(Role.USER); // ✅ default role

        return userRepository.save(user);
    }
}
