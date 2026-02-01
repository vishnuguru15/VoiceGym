package com.voicegym.auth.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class BreathingExerciseRequest {
    private String id;
    private String title;
    private String description;
    private String duration;
    private String difficulty;
    private String icon;   // wind/leaf/bolt
    private String color;  // tailwind gradient string
}
