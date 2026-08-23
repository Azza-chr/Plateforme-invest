package com.tunisiainvest.chatbot.service;

import com.tunisiainvest.chatbot.model.DocumentChunk;
import com.tunisiainvest.chatbot.repository.DocumentChunkRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RagService {

    private final EmbeddingService embeddingService;
    private final QdrantService qdrantService;
    private final DocumentChunkRepository chunkRepository;

    private static final int TOP_K = 5;

    public RagService(EmbeddingService embeddingService,
                      QdrantService qdrantService,
                      DocumentChunkRepository chunkRepository) {
        this.embeddingService = embeddingService;
        this.qdrantService = qdrantService;
        this.chunkRepository = chunkRepository;
    }

    public String getRelevantContext(String userQuestion) {
        List<Double> queryEmbedding = embeddingService.getEmbedding(userQuestion);

        List<Long> relevantIds = qdrantService.searchSimilar(queryEmbedding, TOP_K);

        if (relevantIds.isEmpty()) {
            return "";
        }

        List<DocumentChunk> chunks = chunkRepository.findByIdIn(relevantIds);

        StringBuilder context = new StringBuilder();
        for (DocumentChunk chunk : chunks) {
            context.append("Source: ").append(chunk.getSourceDocument()).append("\n");
            context.append(chunk.getContent()).append("\n\n");
        }

        return context.toString();
    }
}