package com.voicegym.auth.controller;

import com.voicegym.auth.dto.SpeechExerciseRequest;
import com.voicegym.auth.entity.SpeechExercise;
import com.voicegym.auth.service.SpeechExerciseService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/speech-exercises")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class SpeechExerciseController {

    private final SpeechExerciseService service;

    // USER + ADMIN
    @GetMapping
    public List<SpeechExercise> getAll() {
        return service.getAll();
    }

    // USER + ADMIN
    @GetMapping("/{id}")
    public SpeechExercise getById(@PathVariable Long id) {
        return service.getById(id);
    }

    // ADMIN only
    @PostMapping
    public SpeechExercise create(@RequestBody SpeechExerciseRequest req) {
        return service.create(req);
    }

    // ADMIN only
    @PutMapping("/{id}")
    public SpeechExercise update(@PathVariable Long id, @RequestBody SpeechExerciseRequest req) {
        return service.update(id, req);
    }

    // ADMIN only
    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok("Deleted");
    }
}
