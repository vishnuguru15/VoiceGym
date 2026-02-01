package com.voicegym.auth.security;

import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.*;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.*;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthFilter jwtAuthFilter;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http.csrf(csrf -> csrf.disable());
        http.sessionManagement(sm -> sm.sessionCreationPolicy(SessionCreationPolicy.STATELESS));

        http.authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/auth/register", "/api/auth/login").permitAll()

                // Breathing Exercises:
                .requestMatchers(HttpMethod.GET, "/api/breathing-exercises/**").hasAnyRole("USER", "ADMIN")
                .requestMatchers(HttpMethod.POST, "/api/breathing-exercises/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.PUT, "/api/breathing-exercises/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.DELETE, "/api/breathing-exercises/**").hasRole("ADMIN")
                .requestMatchers(org.springframework.http.HttpMethod.GET, "/api/breathing-phases/**")
.hasAnyRole("USER", "ADMIN")

.requestMatchers(org.springframework.http.HttpMethod.POST, "/api/breathing-phases/**")
.hasRole("ADMIN")

.requestMatchers(org.springframework.http.HttpMethod.PUT, "/api/breathing-phases/**")
.hasRole("ADMIN")

.requestMatchers(org.springframework.http.HttpMethod.DELETE, "/api/breathing-phases/**")
.hasRole("ADMIN")
// Speech exercises
.requestMatchers(org.springframework.http.HttpMethod.GET, "/api/speech-exercises/**")
.hasAnyRole("USER", "ADMIN")
.requestMatchers(org.springframework.http.HttpMethod.POST, "/api/speech-exercises/**")
.hasRole("ADMIN")
.requestMatchers(org.springframework.http.HttpMethod.PUT, "/api/speech-exercises/**")
.hasRole("ADMIN")
.requestMatchers(org.springframework.http.HttpMethod.DELETE, "/api/speech-exercises/**")
.hasRole("ADMIN")

// Speech attempts
.requestMatchers("/api/speech-attempts/**")
.hasAnyRole("USER", "ADMIN")


                .anyRequest().authenticated()
        );

        http.addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
