package com.tunisiainvest.chatbot.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "chatbot_logs")
public class ChatbotLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(columnDefinition = "TEXT")
    private String userMessage;

    @Column(columnDefinition = "TEXT")
    private String botResponse;

    private String roleUsed;
    private String languageUsed;
    private boolean wasHandled;

    @Column(insertable = false, updatable = false)
    private LocalDateTime createdAt;

    // Getters et setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getUserMessage() { return userMessage; }
    public void setUserMessage(String userMessage) { this.userMessage = userMessage; }

    public String getBotResponse() { return botResponse; }
    public void setBotResponse(String botResponse) { this.botResponse = botResponse; }

    public String getRoleUsed() { return roleUsed; }
    public void setRoleUsed(String roleUsed) { this.roleUsed = roleUsed; }

    public String getLanguageUsed() { return languageUsed; }
    public void setLanguageUsed(String languageUsed) { this.languageUsed = languageUsed; }

    public boolean isWasHandled() { return wasHandled; }
    public void setWasHandled(boolean wasHandled) { this.wasHandled = wasHandled; }

    public LocalDateTime getCreatedAt() { return createdAt; }
}