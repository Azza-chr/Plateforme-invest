package tn.tunisiainvest.localpartner.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

/**
 * DTO pour transférer les données d'une annonce entre le frontend et le backend.
 * Évite d'exposer l'entité JPA directement (bonne pratique).
 */
public class AnnonceDTO {
    private Long id;
    private String titre;
    private String description;
    private String type;        // "INVESTISSEMENT", "COLLABORATION", "TOURISME"
    private String statut;      // "BROUILLON", "EN_ATTENTE", "PUBLIEE", "REJETEE", "ARCHIVEE"
    private String secteur;
    private String region;
    private String contact;
    private LocalDateTime dateCreation;
    private LocalDateTime dateModification;
    private String motifRejet;
    private int vues;

    // Champs Investissement
    private BigDecimal montantRecherche;
    private Double roiEstime;
    private Integer dureeProjet;

    // Champs Collaboration
    private String typeCollaboration;
    private String profilRecherche;

    // Champs Tourisme
    private String typeProjetTouristique;
    private Integer capaciteAccueil;

    // Pièces jointes
    private List<PieceJointeDTO> piecesJointes;

    // Boost (service de visibilité)
    private LocalDateTime boosteJusquAu;

    public AnnonceDTO() {}

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long v) { this.id = v; }
    public String getTitre() { return titre; }
    public void setTitre(String v) { this.titre = v; }
    public String getDescription() { return description; }
    public void setDescription(String v) { this.description = v; }
    public String getType() { return type; }
    public void setType(String v) { this.type = v; }
    public String getStatut() { return statut; }
    public void setStatut(String v) { this.statut = v; }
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

    public List<PieceJointeDTO> getPiecesJointes() { return piecesJointes; }
    public void setPiecesJointes(List<PieceJointeDTO> v) { this.piecesJointes = v; }

    public LocalDateTime getBoosteJusquAu() { return boosteJusquAu; }
    public void setBoosteJusquAu(LocalDateTime v) { this.boosteJusquAu = v; }
}
