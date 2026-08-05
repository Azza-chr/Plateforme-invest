package com.tunisiainvest.chatbot.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.List;
import java.util.Map;

@Service
public class QdrantService {

    @Value("${qdrant.url}")
    private String qdrantUrl;

    @Value("${qdrant.api.key}")
    private String qdrantApiKey;

    private static final String COLLECTION_NAME = "tunisia_invest_docs";

    private final RestClient restClient = RestClient.create();

    public void savePoint(Long id, List<Double> embedding) {
        Map<String, Object> point = Map.of(
                "id", id,
                "vector", embedding
        );

        Map<String, Object> body = Map.of(
                "points", List.of(point)
        );

        restClient.put()
                .uri(qdrantUrl + "/collections/" + COLLECTION_NAME + "/points")
                .header("api-key", qdrantApiKey)
                .header("Content-Type", "application/json")
                .body(body)
                .retrieve()
                .toBodilessEntity();
    }

    public List<Long> searchSimilar(List<Double> queryEmbedding, int topK) {
        Map<String, Object> body = Map.of(
                "vector", queryEmbedding,
                "limit", topK,
                "with_payload", false
        );

        Map<String, Object> response = restClient.post()
                .uri(qdrantUrl + "/collections/" + COLLECTION_NAME + "/points/search")
                .header("api-key", qdrantApiKey)
                .header("Content-Type", "application/json")
                .body(body)
                .retrieve()
                .body(Map.class);

        List<Map<String, Object>> results = (List<Map<String, Object>>) response.get("result");

        List<Long> ids = new java.util.ArrayList<>();
        for (Map<String, Object> result : results) {
            Number idNumber = (Number) result.get("id");
            ids.add(idNumber.longValue());
        }
        return ids;
    }
}