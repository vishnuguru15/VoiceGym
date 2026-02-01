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


    @Column(nullable = false, length = 50)
    private String exerciseId;

    @Column(nullable = false)
    private int phaseOrder; 

    @Column(nullable = false)
    private String label; 

    @Column(nullable = false)
    private int timeSeconds;
}
