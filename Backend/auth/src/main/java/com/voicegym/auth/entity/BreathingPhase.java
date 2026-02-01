package com.voicegym.auth.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "breathing_phases")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BreathingPhase {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // links to breathing_exercises.id (basic/deep/quick)
    @Column(nullable = false, length = 50)
    private String exerciseId;

    @Column(nullable = false)
    private int phaseOrder; // 1,2,3...

    @Column(nullable = false)
    private String label; // Inhale / Hold / Exhale

    @Column(nullable = false)
    private int timeSeconds;
}
