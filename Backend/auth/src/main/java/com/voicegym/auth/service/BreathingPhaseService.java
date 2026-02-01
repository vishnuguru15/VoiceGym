package com.voicegym.auth.service;

import com.voicegym.auth.dto.BreathingPhaseRequest;
import com.voicegym.auth.entity.BreathingPhase;
import com.voicegym.auth.repository.BreathingPhaseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BreathingPhaseService {

    private final BreathingPhaseRepository repo;

    public List<BreathingPhase> getPhases(String exerciseId) {
        return repo.findByExerciseIdOrderByPhaseOrderAsc(exerciseId);
    }

    public BreathingPhase create(BreathingPhaseRequest req) {
        BreathingPhase p = new BreathingPhase();
        p.setExerciseId(req.getExerciseId());
        p.setPhaseOrder(req.getPhaseOrder());
        p.setLabel(req.getLabel());
        p.setTimeSeconds(req.getTimeSeconds());
        return repo.save(p);
    }

    public BreathingPhase update(Long id, BreathingPhaseRequest req) {
        BreathingPhase p = repo.findById(id).orElseThrow(() -> new RuntimeException("Phase not found"));
        p.setExerciseId(req.getExerciseId());
        p.setPhaseOrder(req.getPhaseOrder());
        p.setLabel(req.getLabel());
        p.setTimeSeconds(req.getTimeSeconds());
        return repo.save(p);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }

    public void deleteByExerciseId(String exerciseId) {
        repo.deleteByExerciseId(exerciseId);
    }
}
