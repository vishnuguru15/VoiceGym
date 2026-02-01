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

    // USER + ADMIN can view
    @GetMapping
    public List<Content> getAll() {
        return contentService.getAll();
    }

    // ADMIN only create
    @PostMapping
    public Content create(@RequestBody ContentRequest req) {
        return contentService.create(req);
    }

    // ADMIN only update
    @PutMapping("/{id}")
    public Content update(@PathVariable Long id, @RequestBody ContentRequest req) {
        return contentService.update(id, req);
    }

    // ADMIN only delete
    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable Long id) {
        contentService.delete(id);
        return ResponseEntity.ok("Deleted");
    }
}
