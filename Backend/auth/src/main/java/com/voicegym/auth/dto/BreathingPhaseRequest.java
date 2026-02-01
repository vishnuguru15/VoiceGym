package com.voicegym.auth.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class BreathingPhaseRequest {
    private String exerciseId;   
    private int phaseOrder;      
    private String label;        
    private int timeSeconds;    
}
