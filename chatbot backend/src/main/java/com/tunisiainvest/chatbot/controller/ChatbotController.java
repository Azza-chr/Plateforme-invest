package com.tunisiainvest.chatbot.controller;

import com.tunisiainvest.chatbot.dto.ChatbotMessageDTO;
import com.tunisiainvest.chatbot.dto.ChatbotReplyDTO;
import com.tunisiainvest.chatbot.service.ChatbotService;
import com.tunisiainvest.chatbot.service.DocumentIngestionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/chatbot")
public class ChatbotController {

    @Autowired
    private ChatbotService chatbotService;

    @Autowired
    private DocumentIngestionService documentIngestionService;

    @PostMapping("/message")
    public ChatbotReplyDTO sendMessage(@RequestBody ChatbotMessageDTO request) {
        return chatbotService.getResponse(
                request.getText(),
                request.getRole(),
                request.getLanguage()
        );
    }

    @PostMapping("/ingest")
    public String ingest() {
        try {
            documentIngestionService.ingestAllDocuments();
            return "Ingestion terminée avec succès.";
        } catch (Exception e) {
            return "Erreur pendant l'ingestion : " + e.getMessage();
        }
    }
}