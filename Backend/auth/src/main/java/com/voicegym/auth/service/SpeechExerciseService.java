package com.voicegym.auth.service;

import com.voicegym.auth.dto.SpeechExerciseRequest;
import com.voicegym.auth.entity.SpeechExercise;
import com.voicegym.auth.repository.SpeechExerciseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SpeechExerciseService {

    private final SpeechExerciseRepository repo;

    public List<SpeechExercise> getAll() {
        return repo.findAll();
    }

    public SpeechExercise getById(Long id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("Exercise not found"));
    }

    public SpeechExercise create(SpeechExerciseRequest req) {
        SpeechExercise ex = new SpeechExercise();
        ex.setTitle(req.getTitle());
        ex.setDescription(req.getDescription());
        ex.setText(req.getText());
        return repo.save(ex);
    }

    public SpeechExercise update(Long id, SpeechExerciseRequest req) {
        SpeechExercise ex = getById(id);
        ex.setTitle(req.getTitle());
        ex.setDescription(req.getDescription());
        ex.setText(req.getText());
        return repo.save(ex);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }
}
