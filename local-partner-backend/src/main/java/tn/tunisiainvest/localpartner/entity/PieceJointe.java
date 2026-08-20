package tn.tunisiainvest.localpartner.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

/**
 * Entité PIECE_JOINTE — stocke les fichiers (PDF, images) liés à une annonce.
 * Les octets bruts sont conservés dans la colonne `donnees` (LONGBLOB MySQL).
 */
@Entity
@Table(name = "piece_jointe")
public class PieceJointe {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "nom_fichier", nullable = false)
    private String nomFichier;

    @Column(name = "type_fichier", nullable = false)
    private String typeFichier; // ex: "application/pdf", "image/jpeg"

    @Column(name = "taille")
    private Long taille; // en octets

    @Lob
    @Column(name = "donnees", nullable = false, columnDefinition = "LONGBLOB")
    private byte[] donnees;

    @Column(name = "date_upload")
    private LocalDateTime dateUpload;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "annonce_id", nullable = false)
    private Annonce annonce;

    @PrePersist
    protected void onCreate() {
        this.dateUpload = LocalDateTime.now();
    }

    // Constructeurs
    public PieceJointe() {}

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNomFichier() { return nomFichier; }
    public void setNomFichier(String nomFichier) { this.nomFichier = nomFichier; }

    public String getTypeFichier() { return typeFichier; }
    public void setTypeFichier(String typeFichier) { this.typeFichier = typeFichier; }

    public Long getTaille() { return taille; }
    public void setTaille(Long taille) { this.taille = taille; }

    public byte[] getDonnees() { return donnees; }
    public void setDonnees(byte[] donnees) { this.donnees = donnees; }

    public LocalDateTime getDateUpload() { return dateUpload; }
    public void setDateUpload(LocalDateTime dateUpload) { this.dateUpload = dateUpload; }

    public Annonce getAnnonce() { return annonce; }
    public void setAnnonce(Annonce annonce) { this.annonce = annonce; }
}
