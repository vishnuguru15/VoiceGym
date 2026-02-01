package com.voicegym.auth.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "speech_attempts")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class SpeechAttempt {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable=false)
    private String userEmail;

    @Column(nullable=false)
    private String exerciseId;

    @Column(nullable=false, length=5000)
    private String transcript;

    @Column(nullable=false)
    private Integer accuracy;

    @Column(nullable=false)
    private LocalDateTime createdAt = LocalDateTime.now();
}
