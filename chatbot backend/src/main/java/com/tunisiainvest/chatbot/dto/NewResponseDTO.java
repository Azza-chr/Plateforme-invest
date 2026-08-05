package com.tunisiainvest.chatbot.dto;

import lombok.Getter;
import lombok.Setter;
import java.util.List;

@Getter
@Setter
public class NewResponseDTO {
    private Long logId;
    private String category;
    private List<String> keywords;
    private String responseFr;
    private String responseEn;
    private String responseAr;
    private String roleSpecific;
    private boolean requiresExpert;
}