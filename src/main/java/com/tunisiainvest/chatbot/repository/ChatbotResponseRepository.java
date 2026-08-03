package com.tunisiainvest.chatbot.repository;


import com.tunisiainvest.chatbot.model.ChatbotResponse;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ChatbotResponseRepository extends JpaRepository<ChatbotResponse, Long> {
}
