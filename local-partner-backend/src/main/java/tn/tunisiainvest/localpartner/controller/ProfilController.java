package tn.tunisiainvest.localpartner.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tn.tunisiainvest.localpartner.dto.ProfilDTO;
import tn.tunisiainvest.localpartner.service.ProfilService;

@RestController
@RequestMapping("/api/local-partner/profil")
public class ProfilController {

    private final ProfilService profilService;

    public ProfilController(ProfilService profilService) {
        this.profilService = profilService;
    }

    @GetMapping
    public ResponseEntity<ProfilDTO> getProfil() {
        return ResponseEntity.ok(profilService.getProfil());
    }

    @PutMapping
    public ResponseEntity<ProfilDTO> updateProfil(@RequestBody ProfilDTO dto) {
        return ResponseEntity.ok(profilService.updateProfil(dto));
    }
}
