package com.tunisiainvest.chatbot.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.JsonNode;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class EmbeddingService {

    @Value("${huggingface.api.key}")
    private String hfApiKey;

    private static final String HF_URL =
            "https://router.huggingface.co/hf-inference/models/sentence-transformers/all-MiniLM-L6-v2/pipeline/feature-extraction";

    private static final int VECTOR_SIZE = 384;

    private final RestClient restClient = RestClient.create();
    private final ObjectMapper objectMapper = new ObjectMapper();

    public List<Double> getEmbedding(String text) {
        Map<String, Object> body = Map.of("inputs", text);

        String rawResponse = restClient.post()
                .uri(HF_URL)
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + hfApiKey)
                .header(HttpHeaders.CONTENT_TYPE, "application/json")
                .body(body)
                .retrieve()
                .body(String.class);

        return parseAndPool(rawResponse);
    }

    // Le modele renvoie un vecteur par MOT du texte (ex: 8 mots -> 8 vecteurs de 384 nombres).
    // On fait une moyenne (mean pooling) pour obtenir UN SEUL vecteur qui represente
    // le sens de la phrase entiere - c'est ce vecteur unique qu'on stocke dans Qdrant.
    private List<Double> parseAndPool(String rawJson) {
        JsonNode root;
        try {
            root = objectMapper.readTree(rawJson);
        } catch (com.fasterxml.jackson.core.JsonProcessingException e) {
            throw new RuntimeException("Failed to parse embedding response", e);
        }

        // Cas 1 : reponse deja "plate" (un seul vecteur de 384 nombres)
        if (root.isArray() && root.size() > 0 && root.get(0).isNumber()) {
            List<Double> vector = new ArrayList<>();
            for (JsonNode value : root) {
                vector.add(value.asDouble());
            }
            return vector;
        }

        // Cas 2 : reponse "par mot" (liste de listes) -> on fait la moyenne
        double[] sums = new double[VECTOR_SIZE];
        int tokenCount = 0;

        for (JsonNode tokenVector : root) {
            for (int i = 0; i < VECTOR_SIZE && i < tokenVector.size(); i++) {
                sums[i] += tokenVector.get(i).asDouble();
            }
            tokenCount++;
        }

        List<Double> averaged = new ArrayList<>();
        for (double sum : sums) {
            averaged.add(tokenCount > 0 ? sum / tokenCount : 0.0);
        }
        return averaged;
    }
}