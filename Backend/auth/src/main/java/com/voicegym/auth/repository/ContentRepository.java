package com.voicegym.auth.repository;

import com.voicegym.auth.entity.Content;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ContentRepository extends JpaRepository<Content, Long> {
}
