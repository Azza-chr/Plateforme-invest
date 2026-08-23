package com.tunisiainvest.chatbot.dto;

import java.util.Map;

public class ChatbotStatsDTO {

    private long totalMessages;
    private long handledCount;
    private long unhandledCount;
    private double redirectionRate;
    private Map<String, Long> messagesByRole;
    private Map<String, Long> messagesByLanguage;

    public ChatbotStatsDTO(long totalMessages, long handledCount, long unhandledCount,
                           double redirectionRate, Map<String, Long> messagesByRole,
                           Map<String, Long> messagesByLanguage) {
        this.totalMessages = totalMessages;
        this.handledCount = handledCount;
        this.unhandledCount = unhandledCount;
        this.redirectionRate = redirectionRate;
        this.messagesByRole = messagesByRole;
        this.messagesByLanguage = messagesByLanguage;
    }

    public long getTotalMessages() { return totalMessages; }
    public long getHandledCount() { return handledCount; }
    public long getUnhandledCount() { return unhandledCount; }
    public double getRedirectionRate() { return redirectionRate; }
    public Map<String, Long> getMessagesByRole() { return messagesByRole; }
    public Map<String, Long> getMessagesByLanguage() { return messagesByLanguage; }
}