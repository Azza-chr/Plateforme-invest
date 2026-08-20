package tn.tunisiainvest.localpartner.dto;

import java.time.LocalDateTime;

public class ProfilDTO {
    private Long id;
    private String nomEntreprise;
    private String email;
    private String telephone;
    private String adresse;
    private String ville;
    private String secteurActivite;
    private String siteWeb;
    private String description;
    private String logoUrl;
    private boolean certifie;
    private LocalDateTime dateInscription;

    public ProfilDTO() {}

    public Long getId() { return id; }
    public void setId(Long v) { this.id = v; }
    public String getNomEntreprise() { return nomEntreprise; }
    public void setNomEntreprise(String v) { this.nomEntreprise = v; }
    public String getEmail() { return email; }
    public void setEmail(String v) { this.email = v; }
    public String getTelephone() { return telephone; }
    public void setTelephone(String v) { this.telephone = v; }
    public String getAdresse() { return adresse; }
    public void setAdresse(String v) { this.adresse = v; }
    public String getVille() { return ville; }
    public void setVille(String v) { this.ville = v; }
    public String getSecteurActivite() { return secteurActivite; }
    public void setSecteurActivite(String v) { this.secteurActivite = v; }
    public String getSiteWeb() { return siteWeb; }
    public void setSiteWeb(String v) { this.siteWeb = v; }
    public String getDescription() { return description; }
    public void setDescription(String v) { this.description = v; }
    public String getLogoUrl() { return logoUrl; }
    public void setLogoUrl(String v) { this.logoUrl = v; }
    public boolean isCertifie() { return certifie; }
    public void setCertifie(boolean v) { this.certifie = v; }
    public LocalDateTime getDateInscription() { return dateInscription; }
    public void setDateInscription(LocalDateTime v) { this.dateInscription = v; }
}
