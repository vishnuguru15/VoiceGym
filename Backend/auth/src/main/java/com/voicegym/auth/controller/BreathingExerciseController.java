package com.voicegym.auth.controller;

import com.voicegym.auth.dto.BreathingExerciseRequest;
import com.voicegym.auth.entity.BreathingExercise;
import com.voicegym.auth.service.BreathingExerciseService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/breathing-exercises")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class BreathingExerciseController {

    private final BreathingExerciseService service;

    // USER + ADMIN
    @GetMapping
    public List<BreathingExercise> getAll() {
        return service.getAll();
    }

    // USER + ADMIN (optional)
    @GetMapping("/{id}")
    public BreathingExercise getOne(@PathVariable String id) {
        return service.getById(id);
    }

    // ADMIN only
    @PostMapping
    public BreathingExercise create(@RequestBody BreathingExerciseRequest req) {
        return service.create(req);
    }

    // ADMIN only
    @PutMapping("/{id}")
    public BreathingExercise update(@PathVariable String id, @RequestBody BreathingExerciseRequest req) {
        return service.update(id, req);
    }

    // ADMIN only
    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable String id) {
        service.delete(id);
        return ResponseEntity.ok("Deleted");
    }
}
