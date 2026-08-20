package tn.tunisiainvest.localpartner.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import tn.tunisiainvest.localpartner.dto.StatistiquesDTO;
import tn.tunisiainvest.localpartner.service.StatistiquesService;

@RestController
@RequestMapping("/api/local-partner")
public class StatistiquesController {

    private final StatistiquesService statsService;

    public StatistiquesController(StatistiquesService statsService) {
        this.statsService = statsService;
    }

    @GetMapping("/statistiques")
    public ResponseEntity<StatistiquesDTO> getStatistiques() {
        return ResponseEntity.ok(statsService.getStatistiques());
    }
}
