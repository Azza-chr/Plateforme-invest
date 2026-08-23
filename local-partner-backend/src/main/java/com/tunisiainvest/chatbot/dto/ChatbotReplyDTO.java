package com.tunisiainvest.chatbot.dto;


import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class ChatbotReplyDTO {
    private String message;
    private boolean requiresExpert;
}
