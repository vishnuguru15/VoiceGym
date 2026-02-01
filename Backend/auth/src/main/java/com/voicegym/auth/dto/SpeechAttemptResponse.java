package com.voicegym.auth.dto;

import lombok.*;

import java.time.LocalDateTime;

@Getter @Setter
@AllArgsConstructor
public class SpeechAttemptResponse {
    private Long id;
    private String userEmail;
    private String exerciseId;
    private String transcript;
    private Integer accuracy;
    private LocalDateTime createdAt;
}
