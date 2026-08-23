package com.tunisiainvest.chatbot.controller;

import com.tunisiainvest.chatbot.dto.ChatbotLogDTO;
import com.tunisiainvest.chatbot.dto.ChatbotStatsDTO;
import com.tunisiainvest.chatbot.dto.NewResponseDTO;
import com.tunisiainvest.chatbot.model.ChatbotLog;
import com.tunisiainvest.chatbot.model.ChatbotResponse;
import com.tunisiainvest.chatbot.repository.ChatbotLogRepository;
import com.tunisiainvest.chatbot.repository.ChatbotResponseRepository;
import com.tunisiainvest.chatbot.service.ChatbotStatsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin/chatbot")
public class AdminChatbotController {

    @Autowired
    private ChatbotStatsService statsService;

    @Autowired
    private ChatbotLogRepository logRepository;

    @Autowired
    private ChatbotResponseRepository responseRepository;

    @GetMapping("/statistiques")
    public ChatbotStatsDTO getStatistiques() {
        return statsService.computeStats();
    }

    @GetMapping("/messages-non-traites")
    public List<ChatbotLogDTO> getMessagesNonTraites() {
        return logRepository.findByWasHandledFalseOrderByCreatedAtDesc()
                .stream()
                .map(log -> new ChatbotLogDTO(
                        log.getId(),
                        log.getUserMessage(),
                        log.getBotResponse(),
                        log.getRoleUsed(),
                        log.getLanguageUsed(),
                        log.getCreatedAt()
                ))
                .collect(Collectors.toList());
    }

    @PostMapping("/reponse")
    public ChatbotLogDTO ajouterReponse(@RequestBody NewResponseDTO dto) {
        // 1. Créer la nouvelle réponse dans la base de connaissances
        ChatbotResponse response = new ChatbotResponse();
        response.setCategory(dto.getCategory());
        response.setKeywords(dto.getKeywords());
        response.setResponseFr(dto.getResponseFr());
        response.setResponseEn(dto.getResponseEn());
        response.setResponseAr(dto.getResponseAr());
        response.setRoleSpecific(dto.getRoleSpecific());
        response.setRequiresExpert(dto.isRequiresExpert());
        responseRepository.save(response);

        // 2. Marquer le log correspondant comme traité
        ChatbotLog log = logRepository.findById(dto.getLogId())
                .orElseThrow(() -> new RuntimeException("Log introuvable: " + dto.getLogId()));
        log.setWasHandled(true);
        log.setBotResponse(dto.getResponseFr());
        logRepository.save(log);

        return new ChatbotLogDTO(
                log.getId(),
                log.getUserMessage(),
                log.getBotResponse(),
                log.getRoleUsed(),
                log.getLanguageUsed(),
                log.getCreatedAt()
        );
    }

    @Autowired
    private com.tunisiainvest.chatbot.service.DocumentIngestionService ingestionService;

    @PostMapping("/ingest-documents")
    public String ingestDocuments() throws java.io.IOException {
        ingestionService.ingestAllDocuments();
        return "Documents ingested successfully.";
    }
}