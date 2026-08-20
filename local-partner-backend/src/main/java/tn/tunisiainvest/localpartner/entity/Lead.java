package tn.tunisiainvest.localpartner.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

/**
 * Entité LEAD — un investisseur qui a manifesté son intérêt
 * pour une annonce du partenaire local.
 */
@Entity
@Table(name = "`lead`")
public class Lead {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "investisseur_nom", nullable = false)
    private String investisseurNom;

    @Column(name = "investisseur_email")
    private String investisseurEmail;

    @Column(name = "investisseur_pays")
    private String investisseurPays;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private StatutLead statut = StatutLead.NOUVEAU;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "annonce_id", nullable = false)
    private Annonce annonce;

    @Column(name = "date_contact")
    private LocalDateTime dateContact;

    @Column(columnDefinition = "TEXT")
    private String message;

    // Constructeurs
    public Lead() {}

    @PrePersist
    protected void onCreate() {
        if (this.dateContact == null) {
            this.dateContact = LocalDateTime.now();
        }
    }

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getInvestisseurNom() { return investisseurNom; }
    public void setInvestisseurNom(String v) { this.investisseurNom = v; }

    public String getInvestisseurEmail() { return investisseurEmail; }
    public void setInvestisseurEmail(String v) { this.investisseurEmail = v; }

    public String getInvestisseurPays() { return investisseurPays; }
    public void setInvestisseurPays(String v) { this.investisseurPays = v; }

    public StatutLead getStatut() { return statut; }
    public void setStatut(StatutLead v) { this.statut = v; }

    public Annonce getAnnonce() { return annonce; }
    public void setAnnonce(Annonce v) { this.annonce = v; }

    public LocalDateTime getDateContact() { return dateContact; }
    public void setDateContact(LocalDateTime v) { this.dateContact = v; }

    public String getMessage() { return message; }
    public void setMessage(String v) { this.message = v; }
}
