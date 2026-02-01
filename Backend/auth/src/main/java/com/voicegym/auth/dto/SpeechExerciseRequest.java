package com.voicegym.auth.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SpeechExerciseRequest {
    private String title;
    private String description;
    private String text;
}
