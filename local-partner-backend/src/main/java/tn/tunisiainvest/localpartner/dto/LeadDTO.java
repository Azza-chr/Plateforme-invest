package tn.tunisiainvest.localpartner.dto;

import java.time.LocalDateTime;

public class LeadDTO {
    private Long id;
    private String investisseurNom;
    private String investisseurEmail;
    private String investisseurPays;
    private String statut;
    private Long annonceId;
    private String annonceTitre;
    private LocalDateTime dateContact;
    private String message;

    public LeadDTO() {}

    public Long getId() { return id; }
    public void setId(Long v) { this.id = v; }
    public String getInvestisseurNom() { return investisseurNom; }
    public void setInvestisseurNom(String v) { this.investisseurNom = v; }
    public String getInvestisseurEmail() { return investisseurEmail; }
    public void setInvestisseurEmail(String v) { this.investisseurEmail = v; }
    public String getInvestisseurPays() { return investisseurPays; }
    public void setInvestisseurPays(String v) { this.investisseurPays = v; }
    public String getStatut() { return statut; }
    public void setStatut(String v) { this.statut = v; }
    public Long getAnnonceId() { return annonceId; }
    public void setAnnonceId(Long v) { this.annonceId = v; }
    public String getAnnonceTitre() { return annonceTitre; }
    public void setAnnonceTitre(String v) { this.annonceTitre = v; }
    public LocalDateTime getDateContact() { return dateContact; }
    public void setDateContact(LocalDateTime v) { this.dateContact = v; }
    public String getMessage() { return message; }
    public void setMessage(String v) { this.message = v; }
}
