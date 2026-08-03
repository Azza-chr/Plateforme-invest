package com.tunisiainvest.chatbot;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class ChatbotApplication {

    public static void main(String[] args) {
        System.out.println(">>> user.dir = " + System.getProperty("user.dir"));
        System.out.println(">>> GROQ_API_KEY = " + System.getenv("GROQ_API_KEY"));
        SpringApplication.run(ChatbotApplication.class, args);
    }}
