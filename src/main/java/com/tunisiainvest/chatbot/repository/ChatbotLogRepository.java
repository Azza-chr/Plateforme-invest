package com.tunisiainvest.chatbot.repository;

import com.tunisiainvest.chatbot.model.ChatbotLog;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ChatbotLogRepository extends JpaRepository<ChatbotLog, Long> {
    long countByWasHandled(boolean wasHandled);
    long countByRoleUsed(String roleUsed);
    long countByLanguageUsed(String languageUsed);
    List<ChatbotLog> findByWasHandledFalseOrderByCreatedAtDesc();
}