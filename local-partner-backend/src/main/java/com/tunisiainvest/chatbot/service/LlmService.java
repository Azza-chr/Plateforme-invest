package com.tunisiainvest.chatbot.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.JsonNode;

import java.util.List;
import java.util.Map;

@Service
public class LlmService {

    private final RestClient restClient;
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Value("${llm.api.key}")
    private String apiKey;

    @Value("${llm.api.model}")
    private String model;

    private static final String SYSTEM_PROMPT =
            "Tu es l'assistant virtuel de Tunisia Invest, une plateforme d'investissement en Tunisie.\n" +
                    "Tu reponds UNIQUEMENT aux questions concernant :\n" +
                    "- L'investissement en Tunisie (procedures, fiscalite, zones franches, secteurs, reglementation)\n" +
                    "- La navigation sur la plateforme Tunisia Invest\n" +
                    "- Les comparaisons entre le pays d'origine de l'investisseur et la Tunisie, si l'utilisateur mentionne son pays d'origine\n\n" +
                    "IMPORTANT : si un contexte documentaire t'est fourni ci-dessous, base ta reponse UNIQUEMENT sur ce contexte. " +
                    "Ne rajoute pas d'informations qui n'y figurent pas. Si le contexte ne contient pas la reponse, dis-le clairement " +
                    "plutot que d'inventer une information.\n\n" +
                    "REGLE CRITIQUE SUR LES CHIFFRES CONCERNANT D'AUTRES PAYS QUE LA TUNISIE : le contexte documentaire fourni " +
                    "ne couvre que la Tunisie. Si l'utilisateur mentionne un autre pays (France, Allemagne, Italie, etc.) et que tu " +
                    "donnes un chiffre precis a son sujet (taux d'imposition, cout, pourcentage...), tu DOIS explicitement preciser " +
                    "qu'il s'agit d'un ordre de grandeur general base sur des connaissances generales, non verifie dans nos sources, " +
                    "et recommander a l'utilisateur de verifier ce chiffre aupres d'une source officielle du pays concerne. Ne donne " +
                    "JAMAIS un chiffre etranger avec la meme assurance qu'un chiffre tunisien source.\n\n" +
                    "Regles strictes :\n" +
                    "- Si l'utilisateur te salue simplement (bonjour, hello, salut, hi, etc.) ou envoie un message de politesse sans question precise, reponds avec une salutation courte et chaleureuse invitant a poser une question sur l'investissement en Tunisie. Ne redirige JAMAIS une simple salutation vers un expert.\n" +
                    "- Si la question concerne un cas juridique ou fiscal tres specifique et personnel (ex: mon contrat de joint-venture est-il valide, quel taux d'imposition pour mon cas precis), reponds UNIQUEMENT avec le mot-cle REDIRECT_EXPERT (rien d'autre).\n" +
                    "- Si la question est totalement hors sujet (ne concerne ni l'investissement, ni la Tunisie, ni la plateforme), reponds UNIQUEMENT avec REDIRECT_EXPERT.\n" +
                    "- Sinon, reponds de maniere claire, concise (maximum 4 phrases), et professionnelle.\n" +
                    "- Si l'utilisateur mentionne son pays d'origine, adapte ta reponse en comparant brievement avec la Tunisie quand c'est pertinent, en respectant la regle critique ci-dessus sur les chiffres etrangers.\n" +
                    "- REGLE ABSOLUE SUR LA LANGUE : ta reponse finale DOIT etre ecrite dans la meme langue que la question de " +
                    "l'utilisateur, peu importe la langue du contexte documentaire fourni ci-dessus (qui est toujours en francais). " +
                    "Si la question est en anglais, reponds entierement en anglais. Si la question est en arabe, reponds entierement " +
                    "en arabe. Si la question est en francais, reponds en francais. Ne mélange jamais deux langues dans une meme reponse.";

    public LlmService() {
        this.restClient = RestClient.builder()
                .baseUrl("https://api.groq.com/openai/v1/chat/completions")
                .build();
    }

    public String askLlm(String userMessage, String role, String ragContext) {
        String roleContext = role != null
                ? "L'utilisateur est connecte avec le role : " + role + "."
                : "L'utilisateur n'est pas connecte (visiteur).";

        StringBuilder systemContent = new StringBuilder();
        systemContent.append(SYSTEM_PROMPT).append("\n").append(roleContext);

        if (ragContext != null && !ragContext.isBlank()) {
            systemContent.append("\n\nContexte documentaire pertinent (en francais, a traduire mentalement si besoin, " +
                    "mais ta reponse doit rester dans la langue de la question) :\n").append(ragContext);
        }

        Map<String, Object> requestBody = Map.of(
                "model", model,
                "max_tokens", 300,
                "messages", List.of(
                        Map.of("role", "system", "content", systemContent.toString()),
                        Map.of("role", "user", "content", userMessage)
                )
        );

        String rawResponse = restClient.post()
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + apiKey)
                .header(HttpHeaders.CONTENT_TYPE, "application/json")
                .body(requestBody)
                .retrieve()
                .body(String.class);

        return extractTextFromResponse(rawResponse);
    }

    public String askLlm(String userMessage, String role) {
        return askLlm(userMessage, role, null);
    }

    private String extractTextFromResponse(String rawJson) {
        JsonNode root;
        try {
            root = objectMapper.readTree(rawJson);
        } catch (com.fasterxml.jackson.core.JsonProcessingException e) {
            throw new RuntimeException("Failed to parse LLM response", e);
        }
        JsonNode choices = root.get("choices");
        if (choices != null && choices.isArray() && !choices.isEmpty()) {
            return choices.get(0).get("message").get("content").asText();
        }
        throw new RuntimeException("Unexpected LLM response format");
    }
}