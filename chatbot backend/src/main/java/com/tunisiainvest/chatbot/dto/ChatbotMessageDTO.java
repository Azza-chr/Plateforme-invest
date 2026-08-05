package com.tunisiainvest.chatbot.dto;


import lombok.Getter;
import lombok.Setter;
import java.util.List;

@Getter
@Setter
public class ChatbotMessageDTO {
    private String text;
    private String role;
    private String language;
    private List<String> history;
}