package com.voicegym.auth.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "speech_exercises")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class SpeechExercise {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false, length = 1000)
    private String description;

    @Column(nullable = false, length = 5000)
    private String text;
}
