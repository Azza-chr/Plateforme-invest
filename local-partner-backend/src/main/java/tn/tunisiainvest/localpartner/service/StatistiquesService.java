package tn.tunisiainvest.localpartner.service;

import org.springframework.stereotype.Service;
import tn.tunisiainvest.localpartner.dto.DashboardStatsDTO;
import tn.tunisiainvest.localpartner.dto.StatistiquesDTO;
import tn.tunisiainvest.localpartner.dto.StatistiquesDTO.VueParJourDTO;
import tn.tunisiainvest.localpartner.dto.StatistiquesDTO.LeadsParAnnonceDTO;
import tn.tunisiainvest.localpartner.entity.StatutAnnonce;
import tn.tunisiainvest.localpartner.repository.AnnonceRepository;
import tn.tunisiainvest.localpartner.repository.LeadRepository;
import tn.tunisiainvest.localpartner.repository.VueJournaliereRepository;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Service pour le dashboard et les statistiques de visibilité.
 */
@Service
public class StatistiquesService {

    private final AnnonceRepository annonceRepo;
    private final LeadRepository leadRepo;
    private final VueJournaliereRepository vueRepo;

    public StatistiquesService(AnnonceRepository annonceRepo, LeadRepository leadRepo,
                               VueJournaliereRepository vueRepo) {
        this.annonceRepo = annonceRepo;
        this.leadRepo = leadRepo;
        this.vueRepo = vueRepo;
    }

    /** Les 4 cartes du dashboard principal */
    public DashboardStatsDTO getDashboardStats() {
        long actives = annonceRepo.countByStatut(StatutAnnonce.PUBLIEE);
        long enAttente = annonceRepo.countByStatut(StatutAnnonce.EN_ATTENTE);

        // Leads du mois en cours
        LocalDateTime debutMois = LocalDateTime.now().withDayOfMonth(1).withHour(0).withMinute(0).withSecond(0);
        long leadsDuMois = leadRepo.countLeadsDepuis(debutMois);

        long vuesTotales = annonceRepo.sumAllVues();

        return new DashboardStatsDTO(actives, enAttente, leadsDuMois, vuesTotales);
    }

    /** Statistiques de visibilité : graphique 30 jours + taux conversion + leads par annonce */
    public StatistiquesDTO getStatistiques() {
        StatistiquesDTO stats = new StatistiquesDTO();

        // Graphique 30 jours (Automatisé par SQL)
        List<Object[]> vuesRaw = vueRepo.getVuesParJourDepuis30Jours();
        List<StatistiquesDTO.VueParJourDTO> vues30 = vuesRaw.stream()
                .map(row -> new StatistiquesDTO.VueParJourDTO(
                        row[0].toString(),
                        ((Number) row[1]).longValue()))
                .collect(Collectors.toList());
        stats.setVues30Jours(vues30);

        // Totaux
        long totalVues = annonceRepo.sumAllVues();
        long totalLeads = leadRepo.count();
        double taux = totalVues > 0 ? Math.round((double) totalLeads / totalVues * 100 * 100.0) / 100.0 : 0;
        stats.setTotalVues(totalVues);
        stats.setTotalLeads(totalLeads);
        stats.setTauxConversion(taux);

        // Leads par annonce
        List<Object[]> lpaRaw = leadRepo.countLeadsParAnnonce();
        List<LeadsParAnnonceDTO> lpa = lpaRaw.stream()
                .map(row -> new LeadsParAnnonceDTO(
                        ((Number) row[0]).longValue(),
                        (String) row[1],
                        ((Number) row[2]).longValue()))
                .collect(Collectors.toList());
        stats.setLeadsParAnnonce(lpa);

        // Leads par type
        List<Object[]> lptRaw = leadRepo.countLeadsParType();
        List<StatistiquesDTO.LeadsParTypeDTO> lpt = lptRaw.stream()
                .map(row -> new StatistiquesDTO.LeadsParTypeDTO(
                        row[0].toString(),
                        ((Number) row[1]).longValue()))
                .collect(Collectors.toList());
        stats.setLeadsParType(lpt);

        return stats;
    }
}
