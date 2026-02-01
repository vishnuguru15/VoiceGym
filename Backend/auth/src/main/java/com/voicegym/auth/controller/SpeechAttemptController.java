package com.voicegym.auth.controller;

import com.voicegym.auth.dto.SpeechAttemptRequest;
import com.voicegym.auth.dto.SpeechAttemptResponse;
import com.voicegym.auth.service.SpeechAttemptService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/speech-attempts")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class SpeechAttemptController {

    private final SpeechAttemptService service;

    
    @PostMapping("/{exerciseId}")
    public SpeechAttemptResponse save(
            @PathVariable String exerciseId,
            @RequestBody SpeechAttemptRequest req,
            Authentication auth
    ) {
        String userEmail = auth.getName(); 
        return service.save(userEmail, exerciseId, req);
    }

    
    @GetMapping("/me")
    public List<SpeechAttemptResponse> myAttempts(Authentication auth) {
        return service.myAttempts(auth.getName());
    }
}
