package com.voicegym.auth.controller;

import com.voicegym.auth.dto.ContentRequest;
import com.voicegym.auth.entity.Content;
import com.voicegym.auth.service.ContentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/content")
@RequiredArgsConstructor
public class ContentController {

    private final ContentService contentService;

    
    @GetMapping
    public List<Content> getAll() {
        return contentService.getAll();
    }

    
    @PostMapping
    public Content create(@RequestBody ContentRequest req) {
        return contentService.create(req);
    }

    
    @PutMapping("/{id}")
    public Content update(@PathVariable Long id, @RequestBody ContentRequest req) {
        return contentService.update(id, req);
    }

    
    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable Long id) {
        contentService.delete(id);
        return ResponseEntity.ok("Deleted");
    }
}
