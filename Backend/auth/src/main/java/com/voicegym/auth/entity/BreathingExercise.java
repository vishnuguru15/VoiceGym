package com.voicegym.auth.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "breathing_exercises")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BreathingExercise {

    @Id
    @Column(length = 50)
    private String id; // basic, deep, quick (same as your routes)

    @Column(nullable = false)
    private String title;

    @Column(nullable = false, length = 1000)
    private String description;

    @Column(nullable = false)
    private String duration; // "4 Seconds - 4 Seconds - 6 Seconds"

    @Column(nullable = false)
    private String difficulty; // Beginner / Intermediate

    @Column(nullable = false)
    private String icon; // "wind" | "leaf" | "bolt"

    @Column(nullable = false)
    private String color; // "from-cyan-400 to-blue-500"
}
