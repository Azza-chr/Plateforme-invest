package tn.tunisiainvest.localpartner.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

/**
 * Entité VUE_JOURNALIERE — nombre de vues par jour pour une annonce.
 * Utilisée pour le graphique des 30 derniers jours.
 */
@Entity
@Table(name = "vue_journaliere")
public class VueJournaliere {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "date_vue", nullable = false)
    private LocalDate dateVue;

    @Column(name = "nombre_vues", nullable = false)
    private int nombreVues;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "annonce_id", nullable = false)
    private Annonce annonce;

    // Constructeurs
    public VueJournaliere() {}

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public LocalDate getDateVue() { return dateVue; }
    public void setDateVue(LocalDate v) { this.dateVue = v; }

    public int getNombreVues() { return nombreVues; }
    public void setNombreVues(int v) { this.nombreVues = v; }

    public Annonce getAnnonce() { return annonce; }
    public void setAnnonce(Annonce v) { this.annonce = v; }
}
