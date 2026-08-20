package tn.tunisiainvest.localpartner.service;

import org.springframework.stereotype.Service;
import tn.tunisiainvest.localpartner.dto.LeadDTO;
import tn.tunisiainvest.localpartner.entity.Lead;
import tn.tunisiainvest.localpartner.entity.StatutLead;
import tn.tunisiainvest.localpartner.repository.LeadRepository;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Service métier pour les leads (investisseurs intéressés).
 */
@Service
public class LeadService {

    private final LeadRepository leadRepo;

    public LeadService(LeadRepository leadRepo) {
        this.leadRepo = leadRepo;
    }

    /** Récupère tous les leads */
    public List<LeadDTO> getAll() {
        return leadRepo.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    /** Met à jour le statut d'un lead (NOUVEAU → CONTACTE → EN_NEGOCIATION) */
    public LeadDTO updateStatut(Long id, String nouveauStatut) {
        Lead lead = leadRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Lead non trouvé : " + id));
        lead.setStatut(StatutLead.valueOf(nouveauStatut));
        return toDTO(leadRepo.save(lead));
    }

    private LeadDTO toDTO(Lead l) {
        LeadDTO dto = new LeadDTO();
        dto.setId(l.getId());
        dto.setInvestisseurNom(l.getInvestisseurNom());
        dto.setInvestisseurEmail(l.getInvestisseurEmail());
        dto.setInvestisseurPays(l.getInvestisseurPays());
        dto.setStatut(l.getStatut().name());
        dto.setAnnonceId(l.getAnnonce().getId());
        dto.setAnnonceTitre(l.getAnnonce().getTitre());
        dto.setDateContact(l.getDateContact());
        dto.setMessage(l.getMessage());
        return dto;
    }
}
