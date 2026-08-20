package tn.tunisiainvest.localpartner.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import tn.tunisiainvest.localpartner.entity.Entreprise;

public interface EntrepriseRepository extends JpaRepository<Entreprise, Long> {
}
