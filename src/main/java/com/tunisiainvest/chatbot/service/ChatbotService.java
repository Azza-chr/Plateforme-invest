package com.tunisiainvest.chatbot.service;

import com.tunisiainvest.chatbot.dto.ChatbotReplyDTO;
import com.tunisiainvest.chatbot.model.ChatbotLog;
import com.tunisiainvest.chatbot.model.ChatbotResponse;
import com.tunisiainvest.chatbot.repository.ChatbotLogRepository;
import com.tunisiainvest.chatbot.repository.ChatbotResponseRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.text.Normalizer;
import java.util.List;
import java.util.regex.Pattern;

@Service
public class ChatbotService {

    private static final Logger log = LoggerFactory.getLogger(ChatbotService.class);

    @Autowired
    private ChatbotResponseRepository repository;

    @Autowired
    private LlmService llmService;

    @Autowired
    private RagService ragService;

    @Autowired
    private ChatbotLogRepository logRepository;

    @Value("${chatbot.use-llm}")
    private boolean useLlm;

    private static final String EXPERT_MESSAGE_FR =
            "Cette question nécessite l'expertise d'un professionnel. Je vous recommande de consulter un expert sur notre plateforme.";
    private static final String EXPERT_MESSAGE_EN =
            "This question requires the expertise of a professional. I recommend consulting an expert on our platform.";

    private static final int CONFIDENCE_THRESHOLD = 1;

    public ChatbotReplyDTO getResponse(String userMessage, String role, String language) {

        RuleMatchResult ruleResult = getRuleBasedResponse(userMessage, role, language);

        if (ruleResult.matched) {
            saveLog(userMessage, ruleResult.reply, role, language);
            return ruleResult.reply;
        }

        if (useLlm) {
            try {
                String ragContext = "";
                try {
                    ragContext = ragService.getRelevantContext(userMessage);
                } catch (Exception ragError) {
                    log.warn("RAG context retrieval failed, continuing without it: {}", ragError.getMessage());
                }

                String llmAnswer = llmService.askLlm(userMessage, role, ragContext);
                String cleanedAnswer = llmAnswer.trim();

                if (cleanedAnswer.toUpperCase().contains("REDIRECT_EXPERT")) {
                    String expertMsg = "en".equalsIgnoreCase(language) ? EXPERT_MESSAGE_EN : EXPERT_MESSAGE_FR;
                    ChatbotReplyDTO redirectReply = new ChatbotReplyDTO(expertMsg, true);
                    saveLog(userMessage, redirectReply, role, language);
                    return redirectReply;
                }

                ChatbotReplyDTO llmReply = new ChatbotReplyDTO(cleanedAnswer, false);
                saveLog(userMessage, llmReply, role, language);
                return llmReply;

            } catch (Exception e) {
                log.warn("LLM call failed, falling back to expert redirect: {}", e.getMessage());
            }
        } else {
            log.info("USE_LLM=false - skipping RAG/LLM, going straight to expert redirect");
        }

        String expertMsg = "en".equalsIgnoreCase(language) ? EXPERT_MESSAGE_EN : EXPERT_MESSAGE_FR;
        ChatbotReplyDTO fallbackReply = new ChatbotReplyDTO(expertMsg, true);
        saveLog(userMessage, fallbackReply, role, language);
        return fallbackReply;
    }

    private void saveLog(String userMessage, ChatbotReplyDTO reply, String role, String language) {
        try {
            ChatbotLog logEntry = new ChatbotLog();
            logEntry.setUserMessage(userMessage);
            logEntry.setBotResponse(reply.getMessage());
            logEntry.setRoleUsed(role);
            logEntry.setLanguageUsed(language);
            logEntry.setWasHandled(!reply.isRequiresExpert());
            logRepository.save(logEntry);
        } catch (Exception e) {
            log.warn("Failed to save chatbot log (non-blocking): {}", e.getMessage());
        }
    }

    private static class RuleMatchResult {
        boolean matched;
        ChatbotReplyDTO reply;

        RuleMatchResult(boolean matched, ChatbotReplyDTO reply) {
            this.matched = matched;
            this.reply = reply;
        }
    }

    private RuleMatchResult getRuleBasedResponse(String userMessage, String role, String language) {
        String normalized = normalize(userMessage);

        List<ChatbotResponse> allResponses = repository.findAll();

        ChatbotResponse bestMatch = null;
        int bestScore = 0;

        for (ChatbotResponse r : allResponses) {
            if (r.getRoleSpecific() != null && !r.getRoleSpecific().equalsIgnoreCase(role)) {
                continue;
            }

            int score = 0;
            for (String keyword : r.getKeywords()) {
                if (normalized.contains(normalize(keyword))) {
                    score++;
                }
            }
            if (score > bestScore) {
                bestScore = score;
                bestMatch = r;
            }
        }

        log.info("Rule match debug - message: '{}', bestMatch id: {}, score: {}, requiresExpert: {}",
                userMessage,
                bestMatch != null ? bestMatch.getId() : "none",
                bestScore,
                bestMatch != null ? bestMatch.isRequiresExpert() : "n/a");

        String expertMsg = "en".equalsIgnoreCase(language) ? EXPERT_MESSAGE_EN : EXPERT_MESSAGE_FR;

        if (bestMatch != null && bestScore >= CONFIDENCE_THRESHOLD && bestMatch.isRequiresExpert()) {
            return new RuleMatchResult(true, new ChatbotReplyDTO(expertMsg, true));
        }

        if (bestMatch != null && bestScore >= CONFIDENCE_THRESHOLD) {
            String reply = "en".equalsIgnoreCase(language) ? bestMatch.getResponseEn() : bestMatch.getResponseFr();
            return new RuleMatchResult(true, new ChatbotReplyDTO(reply, false));
        }

        return new RuleMatchResult(false, null);
    }

    private String normalize(String input) {
        String temp = Normalizer.normalize(input.toLowerCase(), Normalizer.Form.NFD);
        return Pattern.compile("[\\p{InCombiningDiacriticalMarks}]").matcher(temp).replaceAll("");
    }
}