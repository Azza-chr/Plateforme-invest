package com.tunisiainvest.chatbot.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;
import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
public class ChatbotLogDTO {
    private Long id;
    private String userMessage;
    private String botResponse;
    private String roleUsed;
    private String languageUsed;
    private LocalDateTime createdAt;
}