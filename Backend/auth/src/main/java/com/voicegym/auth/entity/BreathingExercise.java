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
    private String id; 

    @Column(nullable = false)
    private String title;

    @Column(nullable = false, length = 1000)
    private String description;

    @Column(nullable = false)
    private String duration; 

    @Column(nullable = false)
    private String difficulty; 

    @Column(nullable = false)
    private String icon; 

    @Column(nullable = false)
    private String color;
}
