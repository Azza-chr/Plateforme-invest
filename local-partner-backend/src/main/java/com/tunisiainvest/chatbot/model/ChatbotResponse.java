package com.tunisiainvest.chatbot.model;


import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.util.List;

@Entity
@Table(name = "chatbot_response")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ChatbotResponse {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String category;

    @ElementCollection
    @CollectionTable(name = "chatbot_keywords", joinColumns = @JoinColumn(name = "response_id"))
    @Column(name = "keyword")
    private List<String> keywords;

    @Column(columnDefinition = "TEXT")
    private String responseFr;

    @Column(columnDefinition = "TEXT")
    private String responseEn;

    @Column(columnDefinition = "TEXT")
    private String responseAr;

    private String roleSpecific;

    private boolean requiresExpert;
}
