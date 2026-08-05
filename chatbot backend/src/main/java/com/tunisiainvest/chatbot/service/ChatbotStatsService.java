package com.tunisiainvest.chatbot.service;

import com.tunisiainvest.chatbot.dto.ChatbotStatsDTO;
import com.tunisiainvest.chatbot.model.ChatbotLog;
import com.tunisiainvest.chatbot.repository.ChatbotLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class ChatbotStatsService {

    @Autowired
    private ChatbotLogRepository logRepository;

    public ChatbotStatsDTO computeStats() {
        List<ChatbotLog> allLogs = logRepository.findAll();

        long total = allLogs.size();
        long handled = allLogs.stream().filter(ChatbotLog::isWasHandled).count();
        long unhandled = total - handled;
        double redirectionRate = total == 0 ? 0.0 : (unhandled * 100.0) / total;

        Map<String, Long> byRole = allLogs.stream()
                .collect(Collectors.groupingBy(
                        log -> log.getRoleUsed() != null ? log.getRoleUsed() : "VISITEUR",
                        Collectors.counting()
                ));

        Map<String, Long> byLanguage = allLogs.stream()
                .collect(Collectors.groupingBy(
                        log -> log.getLanguageUsed() != null ? log.getLanguageUsed() : "inconnu",
                        Collectors.counting()
                ));

        return new ChatbotStatsDTO(total, handled, unhandled, redirectionRate, byRole, byLanguage);
    }
}