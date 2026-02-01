package com.voicegym.auth.controller;

import com.voicegym.auth.dto.BreathingPhaseRequest;
import com.voicegym.auth.entity.BreathingPhase;
import com.voicegym.auth.service.BreathingPhaseService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/breathing-phases")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class BreathingPhaseController {

    private final BreathingPhaseService service;

    
    @GetMapping("/{exerciseId}")
    public List<BreathingPhase> getByExercise(@PathVariable String exerciseId) {
        return service.getPhases(exerciseId);
    }

    
    @PostMapping
    public BreathingPhase create(@RequestBody BreathingPhaseRequest req) {
        return service.create(req);
    }

    
    @PutMapping("/{id}")
    public BreathingPhase update(@PathVariable Long id, @RequestBody BreathingPhaseRequest req) {
        return service.update(id, req);
    }

    
    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok("Deleted");
    }

    
    @DeleteMapping("/exercise/{exerciseId}")
    public ResponseEntity<String> deleteAllForExercise(@PathVariable String exerciseId) {
        service.deleteByExerciseId(exerciseId);
        return ResponseEntity.ok("Deleted all phases for " + exerciseId);
    }
}
