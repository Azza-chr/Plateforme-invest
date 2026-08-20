package tn.tunisiainvest.localpartner.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import tn.tunisiainvest.localpartner.entity.VueJournaliere;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface VueJournaliereRepository extends JpaRepository<VueJournaliere, Long> {

    @Query(value = "SELECT date_vue, SUM(nombre_vues) FROM vue_journaliere WHERE date_vue >= DATE_SUB(CURDATE(), INTERVAL 30 DAY) GROUP BY date_vue ORDER BY date_vue", nativeQuery = true)
    List<Object[]> getVuesParJourDepuis30Jours();

    /** Cherche la ligne du jour pour une annonce donnée (pour l'upsert journalier) */
    Optional<VueJournaliere> findByAnnonceIdAndDateVue(Long annonceId, LocalDate dateVue);
}

