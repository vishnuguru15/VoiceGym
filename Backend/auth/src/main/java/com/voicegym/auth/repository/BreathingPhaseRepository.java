package com.voicegym.auth.repository;

import com.voicegym.auth.entity.BreathingPhase;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BreathingPhaseRepository extends JpaRepository<BreathingPhase, Long> {
    List<BreathingPhase> findByExerciseIdOrderByPhaseOrderAsc(String exerciseId);
    void deleteByExerciseId(String exerciseId);
}
