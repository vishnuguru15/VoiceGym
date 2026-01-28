package com.voicegym.auth.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LoginResponse {

    // Optional: send basic user info (no password)
     private Long id;
    private String email;
    private String message;
}
