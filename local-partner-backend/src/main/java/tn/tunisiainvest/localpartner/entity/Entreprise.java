package tn.tunisiainvest.localpartner.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

/**
 * Entité ENTREPRISE — profil du partenaire local tunisien.
 * Une entreprise peut publier plusieurs annonces.
 */
@Entity
@Table(name = "entreprise")
public class Entreprise {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "nom_entreprise", nullable = false)
    private String nomEntreprise;

    @Column(nullable = false)
    private String email;

    private String telephone;
    private String adresse;
    private String ville;

    @Column(name = "secteur_activite")
    private String secteurActivite;

    @Column(name = "site_web")
    private String siteWeb;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "logo_url", columnDefinition = "LONGTEXT")
    private String logoUrl;

    @Column(nullable = false)
    private boolean certifie = false;

    @Column(name = "date_inscription")
    private LocalDateTime dateInscription;

    // Constructeurs
    public Entreprise() {}

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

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
