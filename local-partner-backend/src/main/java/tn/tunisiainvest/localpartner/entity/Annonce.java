package tn.tunisiainvest.localpartner.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Entité ANNONCE — une opportunité publiée par le partenaire.
 *
 * Les champs sont adaptatifs selon le type :
 *   INVESTISSEMENT → montantRecherche, roiEstime, dureeProjet
 *   COLLABORATION  → typeCollaboration, profilRecherche
 *   TOURISME       → typeProjetTouristique, capaciteAccueil
 */
@Entity
@Table(name = "annonce")
public class Annonce {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String titre;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TypeAnnonce type;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private StatutAnnonce statut = StatutAnnonce.BROUILLON;

    private String secteur;
    private String region;
    private String contact;

    @Column(name = "date_creation")
    private LocalDateTime dateCreation;

    @Column(name = "date_modification")
    private LocalDateTime dateModification;

    @Column(name = "motif_rejet")
    private String motifRejet;

    @Column(nullable = false)
    private int vues = 0;

    // Relation -> Entreprise
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "entreprise_id")
    private Entreprise entreprise;

    // Relation -> Pièces jointes
    @OneToMany(mappedBy = "annonce", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private List<PieceJointe> piecesJointes = new ArrayList<>();

    // Champs INVESTISSEMENT
    @Column(name = "montant_recherche")
    private BigDecimal montantRecherche;

    @Column(name = "roi_estime")
    private Double roiEstime;

    @Column(name = "duree_projet")
    private Integer dureeProjet;

    // Champs COLLABORATION
    @Column(name = "type_collaboration")
    private String typeCollaboration;

    @Column(name = "profil_recherche", columnDefinition = "TEXT")
    private String profilRecherche;

    // Champs TOURISME
    @Column(name = "type_projet_touristique")
    private String typeProjetTouristique;

    @Column(name = "capacite_accueil")
    private Integer capaciteAccueil;

    // Champ BOOST (service de visibilité)
    @Column(name = "booste_jusqua")
    private LocalDateTime boosteJusquAu;

    // Lifecycle callbacks
    @PrePersist
    protected void onCreate() {
        this.dateCreation = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        this.dateModification = LocalDateTime.now();
    }

    // Constructeurs
    public Annonce() {}

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitre() { return titre; }
    public void setTitre(String v) { this.titre = v; }

    public String getDescription() { return description; }
    public void setDescription(String v) { this.description = v; }

    public TypeAnnonce getType() { return type; }
    public void setType(TypeAnnonce v) { this.type = v; }

    public StatutAnnonce getStatut() { return statut; }
    public void setStatut(StatutAnnonce v) { this.statut = v; }

    public String getSecteur() { return secteur; }
    public void setSecteur(String v) { this.secteur = v; }

    public String getRegion() { return region; }
    public void setRegion(String v) { this.region = v; }

    public String getContact() { return contact; }
    public void setContact(String v) { this.contact = v; }

    public LocalDateTime getDateCreation() { return dateCreation; }
    public void setDateCreation(LocalDateTime v) { this.dateCreation = v; }

    public LocalDateTime getDateModification() { return dateModification; }
    public void setDateModification(LocalDateTime v) { this.dateModification = v; }

    public String getMotifRejet() { return motifRejet; }
    public void setMotifRejet(String v) { this.motifRejet = v; }

    public int getVues() { return vues; }
    public void setVues(int v) { this.vues = v; }

    public Entreprise getEntreprise() { return entreprise; }
    public void setEntreprise(Entreprise v) { this.entreprise = v; }

    public List<PieceJointe> getPiecesJointes() { return piecesJointes; }
    public void setPiecesJointes(List<PieceJointe> v) { this.piecesJointes = v; }

    public BigDecimal getMontantRecherche() { return montantRecherche; }
    public void setMontantRecherche(BigDecimal v) { this.montantRecherche = v; }

    public Double getRoiEstime() { return roiEstime; }
    public void setRoiEstime(Double v) { this.roiEstime = v; }

    public Integer getDureeProjet() { return dureeProjet; }
    public void setDureeProjet(Integer v) { this.dureeProjet = v; }

    public String getTypeCollaboration() { return typeCollaboration; }
    public void setTypeCollaboration(String v) { this.typeCollaboration = v; }

    public String getProfilRecherche() { return profilRecherche; }
    public void setProfilRecherche(String v) { this.profilRecherche = v; }

    public String getTypeProjetTouristique() { return typeProjetTouristique; }
    public void setTypeProjetTouristique(String v) { this.typeProjetTouristique = v; }

    public Integer getCapaciteAccueil() { return capaciteAccueil; }
    public void setCapaciteAccueil(Integer v) { this.capaciteAccueil = v; }

    public LocalDateTime getBoosteJusquAu() { return boosteJusquAu; }
    public void setBoosteJusquAu(LocalDateTime v) { this.boosteJusquAu = v; }
}
