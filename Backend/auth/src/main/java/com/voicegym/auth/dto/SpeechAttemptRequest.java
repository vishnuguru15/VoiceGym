package com.voicegym.auth.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SpeechAttemptRequest {
    private String transcript;
    private Integer accuracy;
}
