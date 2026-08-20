package tn.tunisiainvest.localpartner.service;

import org.springframework.stereotype.Service;
import tn.tunisiainvest.localpartner.dto.ProfilDTO;
import tn.tunisiainvest.localpartner.entity.Entreprise;
import tn.tunisiainvest.localpartner.repository.EntrepriseRepository;

/**
 * Service pour le profil de l'entreprise partenaire locale.
 */
@Service
public class ProfilService {

    private final EntrepriseRepository entrepriseRepo;

    public ProfilService(EntrepriseRepository entrepriseRepo) {
        this.entrepriseRepo = entrepriseRepo;
    }

    /** Récupère le profil (id=1 en dev, sera lié au JWT en prod) */
    public ProfilDTO getProfil() {
        Entreprise e = entrepriseRepo.findById(1L)
                .orElseThrow(() -> new RuntimeException("Entreprise non trouvée"));
        return toDTO(e);
    }

    /** Met à jour le profil */
    public ProfilDTO updateProfil(ProfilDTO dto) {
        Entreprise e = entrepriseRepo.findById(1L)
                .orElseThrow(() -> new RuntimeException("Entreprise non trouvée"));
        e.setNomEntreprise(dto.getNomEntreprise());
        e.setEmail(dto.getEmail());
        e.setTelephone(dto.getTelephone());
        e.setAdresse(dto.getAdresse());
        e.setVille(dto.getVille());
        e.setSecteurActivite(dto.getSecteurActivite());
        e.setSiteWeb(dto.getSiteWeb());
        e.setDescription(dto.getDescription());
        e.setLogoUrl(dto.getLogoUrl());
        return toDTO(entrepriseRepo.save(e));
    }

    private ProfilDTO toDTO(Entreprise e) {
        ProfilDTO dto = new ProfilDTO();
        dto.setId(e.getId());
        dto.setNomEntreprise(e.getNomEntreprise());
        dto.setEmail(e.getEmail());
        dto.setTelephone(e.getTelephone());
        dto.setAdresse(e.getAdresse());
        dto.setVille(e.getVille());
        dto.setSecteurActivite(e.getSecteurActivite());
        dto.setSiteWeb(e.getSiteWeb());
        dto.setDescription(e.getDescription());
        dto.setLogoUrl(e.getLogoUrl());
        dto.setCertifie(e.isCertifie());
        dto.setDateInscription(e.getDateInscription());
        return dto;
    }
}
