package tn.tunisiainvest.localpartner.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tn.tunisiainvest.localpartner.dto.LeadDTO;
import tn.tunisiainvest.localpartner.service.LeadService;

import java.util.List;

@RestController
@RequestMapping("/api/local-partner/leads")
public class LeadController {

    private final LeadService leadService;

    public LeadController(LeadService leadService) {
        this.leadService = leadService;
    }

    @GetMapping
    public ResponseEntity<List<LeadDTO>> getAll() {
        return ResponseEntity.ok(leadService.getAll());
    }

    @PatchMapping("/{id}/statut")
    public ResponseEntity<LeadDTO> updateStatut(@PathVariable Long id, @RequestParam String statut) {
        return ResponseEntity.ok(leadService.updateStatut(id, statut));
    }
}
