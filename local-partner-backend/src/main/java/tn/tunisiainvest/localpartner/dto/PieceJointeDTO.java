package tn.tunisiainvest.localpartner.dto;

import java.time.LocalDateTime;

/**
 * DTO léger pour exposer les métadonnées d'une pièce jointe (sans les octets bruts).
 */
public class PieceJointeDTO {

    private Long id;
    private String nomFichier;
    private String typeFichier;
    private Long taille;
    private LocalDateTime dateUpload;

    public PieceJointeDTO() {}

    public PieceJointeDTO(Long id, String nomFichier, String typeFichier, Long taille, LocalDateTime dateUpload) {
        this.id = id;
        this.nomFichier = nomFichier;
        this.typeFichier = typeFichier;
        this.taille = taille;
        this.dateUpload = dateUpload;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNomFichier() { return nomFichier; }
    public void setNomFichier(String nomFichier) { this.nomFichier = nomFichier; }

    public String getTypeFichier() { return typeFichier; }
    public void setTypeFichier(String typeFichier) { this.typeFichier = typeFichier; }

    public Long getTaille() { return taille; }
    public void setTaille(Long taille) { this.taille = taille; }

    public LocalDateTime getDateUpload() { return dateUpload; }
    public void setDateUpload(LocalDateTime dateUpload) { this.dateUpload = dateUpload; }
}
