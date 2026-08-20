package tn.tunisiainvest.localpartner.controller;

import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import tn.tunisiainvest.localpartner.dto.AnnonceDTO;
import tn.tunisiainvest.localpartner.dto.PieceJointeDTO;
import tn.tunisiainvest.localpartner.service.AnnonceService;
import tn.tunisiainvest.localpartner.service.PieceJointeService;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/local-partner/annonces")
public class AnnonceController {

    private final AnnonceService annonceService;
    private final PieceJointeService pieceJointeService;

    public AnnonceController(AnnonceService annonceService, PieceJointeService pieceJointeService) {
        this.annonceService = annonceService;
        this.pieceJointeService = pieceJointeService;
    }

    @GetMapping
    public ResponseEntity<List<AnnonceDTO>> getAll() {
        return ResponseEntity.ok(annonceService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<AnnonceDTO> getById(@PathVariable Long id) {
        return ResponseEntity.ok(annonceService.getById(id));
    }

    /**
     * Enregistre une vue sur une annonce.
     * Appelé automatiquement par le frontend à chaque ouverture de la page de détail.
     * POST /api/local-partner/annonces/{id}/vue
     *
     * Double écriture (dans la même transaction) :
     *   – annonce.vues++
     *   – vue_journaliere : upsert sur la ligne du jour
     */
    @PostMapping("/{id}/vue")
    public ResponseEntity<Void> enregistrerVue(@PathVariable Long id) {
        annonceService.incrementerVue(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping
    public ResponseEntity<AnnonceDTO> creer(@RequestBody AnnonceDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(annonceService.creer(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<AnnonceDTO> modifier(@PathVariable Long id, @RequestBody AnnonceDTO dto) {
        return ResponseEntity.ok(annonceService.modifier(id, dto));
    }

    @PatchMapping("/{id}/soumettre")
    public ResponseEntity<AnnonceDTO> soumettre(@PathVariable Long id) {
        return ResponseEntity.ok(annonceService.soumettre(id));
    }

    @PatchMapping("/{id}/archiver")
    public ResponseEntity<AnnonceDTO> archiver(@PathVariable Long id) {
        return ResponseEntity.ok(annonceService.archiver(id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> supprimer(@PathVariable Long id) {
        annonceService.supprimer(id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/approuver")
    public ResponseEntity<AnnonceDTO> approuver(@PathVariable Long id) {
        return ResponseEntity.ok(annonceService.approuver(id));
    }

    @PatchMapping("/{id}/rejeter")
    public ResponseEntity<AnnonceDTO> rejeter(@PathVariable Long id, @RequestParam String motif) {
        return ResponseEntity.ok(annonceService.rejeter(id, motif));
    }

    // Pièces Jointes
    @PostMapping(value = "/{id}/pieces-jointes", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<List<PieceJointeDTO>> uploadPiecesJointes(
            @PathVariable Long id,
            @RequestParam("fichiers") List<MultipartFile> fichiers) throws IOException {
        List<PieceJointeDTO> saved = pieceJointeService.sauvegarder(id, fichiers);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @GetMapping("/{id}/pieces-jointes")
    public ResponseEntity<List<PieceJointeDTO>> listPiecesJointes(@PathVariable Long id) {
        return ResponseEntity.ok(pieceJointeService.listerParAnnonce(id));
    }

    // Téléchargement d'un fichier spécifique par son ID
    @GetMapping("/pieces-jointes/{fileId}")
    public ResponseEntity<byte[]> telecharger(@PathVariable Long fileId) {
        PieceJointeService.FichierData data = pieceJointeService.telecharger(fileId);
        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(data.typeFichier()))
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + data.nomFichier() + "\"")
                .body(data.donnees());
    }

    // Suppression d'une pièce jointe par son ID
    @DeleteMapping("/pieces-jointes/{fileId}")
    public ResponseEntity<Void> supprimerFichier(@PathVariable Long fileId) {
        pieceJointeService.supprimer(fileId);
        return ResponseEntity.noContent().build();
    }
}
