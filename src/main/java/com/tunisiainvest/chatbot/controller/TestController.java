package com.tunisiainvest.chatbot.controller;

import com.tunisiainvest.chatbot.service.DocumentIngestionService;
import com.tunisiainvest.chatbot.service.EmbeddingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
public class TestController {

    @Autowired
    private EmbeddingService embeddingService;

    @Autowired
    private DocumentIngestionService documentIngestionService;

    @GetMapping("/api/test/embedding")
    public Map<String, Object> testEmbedding(@RequestParam String text) {
        List<Double> vector = embeddingService.getEmbedding(text);

        return Map.of(
                "text", text,
                "vectorSize", vector.size(),
                "firstFiveValues", vector.subList(0, Math.min(5, vector.size()))
        );
    }

    @PostMapping("/api/test/ingest")
    public Map<String, String> ingest() throws Exception {
        documentIngestionService.ingestAllDocuments();
        return Map.of("status", "Ingestion terminee avec succes");
    }
}