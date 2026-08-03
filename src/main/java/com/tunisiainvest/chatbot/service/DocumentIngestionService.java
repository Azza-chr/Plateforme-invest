package com.tunisiainvest.chatbot.service;

import com.tunisiainvest.chatbot.model.DocumentChunk;
import com.tunisiainvest.chatbot.repository.DocumentChunkRepository;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

@Service
public class DocumentIngestionService {

    private final EmbeddingService embeddingService;
    private final QdrantService qdrantService;
    private final DocumentChunkRepository chunkRepository;

    public DocumentIngestionService(EmbeddingService embeddingService,
                                    QdrantService qdrantService,
                                    DocumentChunkRepository chunkRepository) {
        this.embeddingService = embeddingService;
        this.qdrantService = qdrantService;
        this.chunkRepository = chunkRepository;
    }

    private static final String[] FILE_NAMES = {
            "creation-entreprise.txt",
            "fiscalite-tunisie.txt",
            "reglementation-investissement.txt",
            "zones-franches.txt"
    };

    public void ingestAllDocuments() throws IOException {
        for (String fileName : FILE_NAMES) {
            Path path = Path.of("documents", fileName);
            String fullText = Files.readString(path);

            // Découpage en paragraphes : on sépare sur les lignes vides
            String[] paragraphs = fullText.split("\\n\\s*\\n");

            int chunkIndex = 0;
            for (String paragraph : paragraphs) {
                String cleaned = paragraph.trim();
                if (cleaned.isEmpty()) continue; // on ignore les paragraphes vides

                // 1. Sauvegarder le texte dans MySQL
                DocumentChunk chunk = new DocumentChunk();
                chunk.setSourceDocument(fileName);
                chunk.setChunkIndex(chunkIndex);
                chunk.setContent(cleaned);
                DocumentChunk saved = chunkRepository.save(chunk);

                // 2. Générer l'embedding pour ce morceau
                List<Double> embedding = embeddingService.getEmbedding(cleaned);

                // 3. Envoyer le vecteur à Qdrant, avec le même id que MySQL
                qdrantService.savePoint(saved.getId(), embedding);

                chunkIndex++;
            }
        }
    }
}