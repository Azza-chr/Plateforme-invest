package com.tunisiainvest.chatbot.repository;

import com.tunisiainvest.chatbot.model.DocumentChunk;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DocumentChunkRepository extends JpaRepository<DocumentChunk, Long> {
    List<DocumentChunk> findByIdIn(List<Long> ids);
}