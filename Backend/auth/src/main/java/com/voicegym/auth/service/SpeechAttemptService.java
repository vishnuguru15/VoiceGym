package com.voicegym.auth.service;

import com.voicegym.auth.dto.SpeechAttemptRequest;
import com.voicegym.auth.dto.SpeechAttemptResponse;
import com.voicegym.auth.entity.SpeechAttempt;
import com.voicegym.auth.repository.SpeechAttemptRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SpeechAttemptService {

    private final SpeechAttemptRepository repo;

    public SpeechAttemptResponse save(String userEmail, String exerciseId, SpeechAttemptRequest req) {
        SpeechAttempt a = new SpeechAttempt();
        a.setUserEmail(userEmail);
        a.setExerciseId(exerciseId);
        a.setTranscript(req.getTranscript());
        a.setAccuracy(req.getAccuracy());

        SpeechAttempt saved = repo.save(a);

        return new SpeechAttemptResponse(
                saved.getId(),
                saved.getUserEmail(),
                saved.getExerciseId(),
                saved.getTranscript(),
                saved.getAccuracy(),
                saved.getCreatedAt()
        );
    }

    public List<SpeechAttemptResponse> myAttempts(String userEmail) {
        return repo.findByUserEmailOrderByCreatedAtDesc(userEmail)
                .stream()
                .map(x -> new SpeechAttemptResponse(
                        x.getId(), x.getUserEmail(), x.getExerciseId(),
                        x.getTranscript(), x.getAccuracy(), x.getCreatedAt()
                ))
                .toList();
    }
}
