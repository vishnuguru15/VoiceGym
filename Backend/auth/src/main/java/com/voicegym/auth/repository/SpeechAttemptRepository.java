package com.voicegym.auth.repository;

import com.voicegym.auth.entity.SpeechAttempt;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SpeechAttemptRepository extends JpaRepository<SpeechAttempt, Long> {
    List<SpeechAttempt> findByUserEmailOrderByCreatedAtDesc(String userEmail);
    List<SpeechAttempt> findByUserEmailAndExerciseIdOrderByCreatedAtDesc(String userEmail, String exerciseId);
}
