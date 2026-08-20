package tn.tunisiainvest.localpartner.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tn.tunisiainvest.localpartner.dto.AnnonceDTO;
import tn.tunisiainvest.localpartner.dto.PieceJointeDTO;
import tn.tunisiainvest.localpartner.entity.*;
import tn.tunisiainvest.localpartner.repository.AnnonceRepository;
import tn.tunisiainvest.localpartner.repository.EntrepriseRepository;
import tn.tunisiainvest.localpartner.repository.VueJournaliereRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Service métier pour la gestion des annonces.
 * Contient toute la logique du cycle de vie :
 *   BROUILLON → EN_ATTENTE → PUBLIEE / REJETEE → ARCHIVEE
 */
@Service
@Transactional
public class AnnonceService {

    private final AnnonceRepository annonceRepo;
    private final EntrepriseRepository entrepriseRepo;
    private final VueJournaliereRepository vueRepo;

    public AnnonceService(AnnonceRepository annonceRepo,
                          EntrepriseRepository entrepriseRepo,
                          VueJournaliereRepository vueRepo) {
        this.annonceRepo = annonceRepo;
        this.entrepriseRepo = entrepriseRepo;
        this.vueRepo = vueRepo;
    }

    /**
     * Incrémente le compteur de vues d'une annonce.
     * Deux écritures atomiques dans la même transaction :
     *   1. annonce.vues++          → compteur global sur l'entité
     *   2. vue_journaliere upsert  → ligne du jour (créée ou incrémentée)
     *
     * Appelé par POST /api/local-partner/annonces/{id}/vue
     * depuis la page publique de détail de l'annonce.
     */
    public void incrementerVue(Long annonceId) {
        // 1. Incrémenter le compteur global
        Annonce annonce = annonceRepo.findById(annonceId)
                .orElseThrow(() -> new RuntimeException("Annonce non trouvée : " + annonceId));
        annonce.setVues(annonce.getVues() + 1);
        annonceRepo.save(annonce);

        // 2. Upsert vue_journaliere : +1 sur la ligne du jour, ou création si absente
        LocalDate aujourd_hui = LocalDate.now();
        VueJournaliere vueJour = vueRepo
                .findByAnnonceIdAndDateVue(annonceId, aujourd_hui)
                .orElseGet(() -> {
                    VueJournaliere v = new VueJournaliere();
                    v.setAnnonce(annonce);
                    v.setDateVue(aujourd_hui);
                    v.setNombreVues(0);
                    return v;
                });
        vueJour.setNombreVues(vueJour.getNombreVues() + 1);
        vueRepo.save(vueJour);
    }

    /** Récupère toutes les annonces */
    public List<AnnonceDTO> getAll() {
        return annonceRepo.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    /** Récupère une annonce par ID */
    public AnnonceDTO getById(Long id) {
        Annonce a = annonceRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Annonce non trouvée : " + id));
        return toDTO(a);
    }

    /** Crée une nouvelle annonce (statut = BROUILLON) */
    public AnnonceDTO creer(AnnonceDTO dto) {
        Annonce a = new Annonce();
        mapFromDTO(dto, a);
        a.setStatut(StatutAnnonce.BROUILLON);
        a.setVues(0);

        // Associer à l'entreprise (id=1 par défaut pour le dev)
        Entreprise e = entrepriseRepo.findById(1L)
                .orElseThrow(() -> new RuntimeException("Entreprise non trouvée"));
        a.setEntreprise(e);

        return toDTO(annonceRepo.save(a));
    }

    /** Modifier une annonce existante */
    public AnnonceDTO modifier(Long id, AnnonceDTO dto) {
        Annonce a = annonceRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Annonce non trouvée : " + id));
        mapFromDTO(dto, a);
        return toDTO(annonceRepo.save(a));
    }

    /** Soumettre un brouillon pour validation (BROUILLON → EN_ATTENTE) */
    public AnnonceDTO soumettre(Long id) {
        Annonce a = annonceRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Annonce non trouvée : " + id));
        if (a.getStatut() != StatutAnnonce.BROUILLON) {
            throw new RuntimeException("Seul un brouillon peut être soumis. Statut actuel : " + a.getStatut());
        }
        a.setStatut(StatutAnnonce.EN_ATTENTE);
        return toDTO(annonceRepo.save(a));
    }

    /** Archiver une annonce (PUBLIEE ou REJETEE → ARCHIVEE) */
    public AnnonceDTO archiver(Long id) {
        Annonce a = annonceRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Annonce non trouvée : " + id));
        if (a.getStatut() != StatutAnnonce.PUBLIEE && a.getStatut() != StatutAnnonce.REJETEE) {
            throw new RuntimeException("Seule une annonce publiée ou rejetée peut être archivée.");
        }
        a.setStatut(StatutAnnonce.ARCHIVEE);
        return toDTO(annonceRepo.save(a));
    }

    /** Supprimer un brouillon uniquement */
    public void supprimer(Long id) {
        Annonce a = annonceRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Annonce non trouvée : " + id));
        if (a.getStatut() != StatutAnnonce.BROUILLON) {
            throw new RuntimeException("Seul un brouillon peut être supprimé.");
        }
        annonceRepo.delete(a);
    }

    /** Approuver une annonce en attente (EN_ATTENTE → PUBLIEE) */
    public AnnonceDTO approuver(Long id) {
        Annonce a = annonceRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Annonce non trouvée : " + id));
        if (a.getStatut() != StatutAnnonce.EN_ATTENTE) {
            throw new RuntimeException("Seule une annonce en attente peut être approuvée.");
        }
        a.setStatut(StatutAnnonce.PUBLIEE);
        a.setMotifRejet(null);
        return toDTO(annonceRepo.save(a));
    }

    /** Rejeter une annonce en attente (EN_ATTENTE → REJETEE) */
    public AnnonceDTO rejeter(Long id, String motif) {
        Annonce a = annonceRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Annonce non trouvée : " + id));
        if (a.getStatut() != StatutAnnonce.EN_ATTENTE) {
            throw new RuntimeException("Seule une annonce en attente peut être rejetée.");
        }
        a.setStatut(StatutAnnonce.REJETEE);
        a.setMotifRejet(motif);
        return toDTO(annonceRepo.save(a));
    }

    // Mapping Entité / DTO

    private AnnonceDTO toDTO(Annonce a) {
        AnnonceDTO dto = new AnnonceDTO();
        dto.setId(a.getId());
        dto.setTitre(a.getTitre());
        dto.setDescription(a.getDescription());
        dto.setType(a.getType().name());
        dto.setStatut(a.getStatut().name());
        dto.setSecteur(a.getSecteur());
        dto.setRegion(a.getRegion());
        dto.setContact(a.getContact());
        dto.setDateCreation(a.getDateCreation());
        dto.setDateModification(a.getDateModification());
        dto.setMotifRejet(a.getMotifRejet());
        dto.setVues(a.getVues());
        dto.setMontantRecherche(a.getMontantRecherche());
        dto.setRoiEstime(a.getRoiEstime());
        dto.setDureeProjet(a.getDureeProjet());
        dto.setTypeCollaboration(a.getTypeCollaboration());
        dto.setProfilRecherche(a.getProfilRecherche());
        dto.setTypeProjetTouristique(a.getTypeProjetTouristique());
        dto.setCapaciteAccueil(a.getCapaciteAccueil());
        dto.setBoosteJusquAu(a.getBoosteJusquAu());

        if (a.getPiecesJointes() != null) {
            dto.setPiecesJointes(a.getPiecesJointes().stream()
                    .map(pj -> new PieceJointeDTO(
                            pj.getId(),
                            pj.getNomFichier(),
                            pj.getTypeFichier(),
                            pj.getTaille(),
                            pj.getDateUpload()
                    ))
                    .collect(Collectors.toList()));
        }
        return dto;
    }

    private void mapFromDTO(AnnonceDTO dto, Annonce a) {
        a.setTitre(dto.getTitre());
        a.setDescription(dto.getDescription());
        a.setType(TypeAnnonce.valueOf(dto.getType()));
        a.setSecteur(dto.getSecteur());
        a.setRegion(dto.getRegion());
        a.setContact(dto.getContact());
        a.setMontantRecherche(dto.getMontantRecherche());
        a.setRoiEstime(dto.getRoiEstime());
        a.setDureeProjet(dto.getDureeProjet());
        a.setTypeCollaboration(dto.getTypeCollaboration());
        a.setProfilRecherche(dto.getProfilRecherche());
        a.setTypeProjetTouristique(dto.getTypeProjetTouristique());
        a.setCapaciteAccueil(dto.getCapaciteAccueil());
    }
}
