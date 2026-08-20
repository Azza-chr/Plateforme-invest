package tn.tunisiainvest.localpartner.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import tn.tunisiainvest.localpartner.entity.Lead;
import java.time.LocalDateTime;
import java.util.List;

public interface LeadRepository extends JpaRepository<Lead, Long> {

    List<Lead> findByAnnonceId(Long annonceId);

    @Query("SELECT COUNT(l) FROM Lead l WHERE l.dateContact >= :debut")
    long countLeadsDepuis(@Param("debut") LocalDateTime debut);

    @Query("SELECT l.annonce.id, l.annonce.titre, COUNT(l) FROM Lead l GROUP BY l.annonce.id, l.annonce.titre ORDER BY COUNT(l) DESC")
    List<Object[]> countLeadsParAnnonce();

    @Query("SELECT l.annonce.type, COUNT(l) FROM Lead l GROUP BY l.annonce.type ORDER BY COUNT(l) DESC")
    List<Object[]> countLeadsParType();
}
