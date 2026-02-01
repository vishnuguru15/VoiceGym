package com.voicegym.auth.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class BreathingPhaseRequest {
    private String exerciseId;   // basic/deep/quick
    private int phaseOrder;      // 1,2,3
    private String label;        // Inhale/Hold/Exhale
    private int timeSeconds;     // 4,6,8...
}
