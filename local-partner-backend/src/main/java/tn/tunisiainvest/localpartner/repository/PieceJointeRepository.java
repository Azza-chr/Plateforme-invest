package tn.tunisiainvest.localpartner.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import tn.tunisiainvest.localpartner.entity.PieceJointe;
import java.util.List;

public interface PieceJointeRepository extends JpaRepository<PieceJointe, Long> {

    List<PieceJointe> findByAnnonceId(Long annonceId);
}
