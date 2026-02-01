package com.voicegym.auth.service;

import com.voicegym.auth.dto.LoginRequest;
import com.voicegym.auth.dto.LoginResponse;
import com.voicegym.auth.entity.User;
import com.voicegym.auth.exception.InvalidCredentialsException;
import com.voicegym.auth.repository.UserRepository;
import com.voicegym.auth.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public LoginResponse login(LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new InvalidCredentialsException("Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new InvalidCredentialsException("Invalid email or password");
        }

        String token = jwtService.generateToken(user.getEmail(), user.getRole().name());

        return new LoginResponse(token, user.getEmail(), user.getUsername(), user.getRole().name());
    }
}
