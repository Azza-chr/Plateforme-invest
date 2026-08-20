package tn.tunisiainvest.localpartner.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import tn.tunisiainvest.localpartner.entity.Annonce;
import tn.tunisiainvest.localpartner.entity.StatutAnnonce;
import java.util.List;

public interface AnnonceRepository extends JpaRepository<Annonce, Long> {

    List<Annonce> findByEntrepriseId(Long entrepriseId);

    long countByStatut(StatutAnnonce statut);

    @Query("SELECT COALESCE(SUM(a.vues), 0) FROM Annonce a")
    long sumAllVues();
}
