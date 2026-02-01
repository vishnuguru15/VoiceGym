package com.voicegym.auth.service;

import com.voicegym.auth.dto.ContentRequest;
import com.voicegym.auth.entity.Content;
import com.voicegym.auth.repository.ContentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ContentService {

    private final ContentRepository contentRepository;

    public List<Content> getAll() {
        return contentRepository.findAll();
    }

    public Content create(ContentRequest req) {
        Content c = new Content();
        c.setTitle(req.getTitle());
        c.setBody(req.getBody());
        return contentRepository.save(c);
    }

    public Content update(Long id, ContentRequest req) {
        Content c = contentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Content not found"));
        c.setTitle(req.getTitle());
        c.setBody(req.getBody());
        return contentRepository.save(c);
    }

    public void delete(Long id) {
        contentRepository.deleteById(id);
    }
}
