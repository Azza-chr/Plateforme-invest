package tn.tunisiainvest.localpartner.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import tn.tunisiainvest.localpartner.dto.DashboardStatsDTO;
import tn.tunisiainvest.localpartner.service.StatistiquesService;

@RestController
public class DashboardController {

    private final StatistiquesService statsService;

    public DashboardController(StatistiquesService statsService) {
        this.statsService = statsService;
    }

    @GetMapping({"/api/dev/local-partner/dashboard", "/api/local-partner/dashboard"})
    public ResponseEntity<DashboardStatsDTO> getDashboard() {
        return ResponseEntity.ok(statsService.getDashboardStats());
    }
}
