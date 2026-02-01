package com.voicegym.auth.service;

import com.voicegym.auth.dto.BreathingExerciseRequest;
import com.voicegym.auth.entity.BreathingExercise;
import com.voicegym.auth.repository.BreathingExerciseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BreathingExerciseService {

    private final BreathingExerciseRepository repo;

    public List<BreathingExercise> getAll() {
        return repo.findAll();
    }

    public BreathingExercise getById(String id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("Exercise not found"));
    }

    public BreathingExercise create(BreathingExerciseRequest req) {
        BreathingExercise ex = new BreathingExercise();
        ex.setId(req.getId());
        ex.setTitle(req.getTitle());
        ex.setDescription(req.getDescription());
        ex.setDuration(req.getDuration());
        ex.setDifficulty(req.getDifficulty());
        ex.setIcon(req.getIcon());
        ex.setColor(req.getColor());
        return repo.save(ex);
    }

    public BreathingExercise update(String id, BreathingExerciseRequest req) {
        BreathingExercise ex = repo.findById(id).orElseThrow(() -> new RuntimeException("Exercise not found"));
        ex.setTitle(req.getTitle());
        ex.setDescription(req.getDescription());
        ex.setDuration(req.getDuration());
        ex.setDifficulty(req.getDifficulty());
        ex.setIcon(req.getIcon());
        ex.setColor(req.getColor());
        return repo.save(ex);
    }

    public void delete(String id) {
        repo.deleteById(id);
    }
}
