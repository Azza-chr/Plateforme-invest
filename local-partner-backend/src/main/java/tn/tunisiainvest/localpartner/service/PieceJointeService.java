package tn.tunisiainvest.localpartner.service;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import tn.tunisiainvest.localpartner.dto.PieceJointeDTO;
import tn.tunisiainvest.localpartner.entity.Annonce;
import tn.tunisiainvest.localpartner.entity.PieceJointe;
import tn.tunisiainvest.localpartner.repository.AnnonceRepository;
import tn.tunisiainvest.localpartner.repository.PieceJointeRepository;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@Service
public class PieceJointeService {

    private final PieceJointeRepository pieceJointeRepository;
    private final AnnonceRepository annonceRepository;

    public PieceJointeService(PieceJointeRepository pieceJointeRepository,
                               AnnonceRepository annonceRepository) {
        this.pieceJointeRepository = pieceJointeRepository;
        this.annonceRepository = annonceRepository;
    }

    /**
     * Sauvegarde une liste de fichiers liés à une annonce.
     * Les fichiers sont stockés en binaire (LONGBLOB) dans la table piece_jointe.
     */
    public List<PieceJointeDTO> sauvegarder(Long annonceId, List<MultipartFile> fichiers) throws IOException {
        Annonce annonce = annonceRepository.findById(annonceId)
                .orElseThrow(() -> new RuntimeException("Annonce introuvable : " + annonceId));

        List<PieceJointeDTO> resultats = new ArrayList<>();

        for (MultipartFile fichier : fichiers) {
            if (fichier.isEmpty()) continue;

            // Validation : types acceptés (via contentType ou extension)
            String contentType = fichier.getContentType();
            String filename = fichier.getOriginalFilename() != null ? fichier.getOriginalFilename().toLowerCase() : "";
            
            boolean isAllowedType = (contentType != null && (
                contentType.startsWith("image/") || 
                contentType.equals("application/pdf") ||
                contentType.contains("officedocument") ||
                contentType.contains("msword") ||
                contentType.contains("excel") ||
                contentType.contains("zip") ||
                contentType.equals("application/octet-stream")
            ));

            boolean isAllowedExt = (
                filename.endsWith(".pdf") || filename.endsWith(".png") || 
                filename.endsWith(".jpg") || filename.endsWith(".jpeg") || 
                filename.endsWith(".webp") || filename.endsWith(".gif") ||
                filename.endsWith(".doc") || filename.endsWith(".docx") ||
                filename.endsWith(".xls") || filename.endsWith(".xlsx") ||
                filename.endsWith(".zip") || filename.endsWith(".txt")
            );

            if (!isAllowedType && !isAllowedExt) {
                throw new RuntimeException("Type de fichier non autorisé : " + contentType + 
                    " (" + filename + ").");
            }

            if (contentType == null || contentType.equals("application/octet-stream")) {
                if (filename.endsWith(".pdf")) contentType = "application/pdf";
                else if (filename.endsWith(".png")) contentType = "image/png";
                else if (filename.endsWith(".jpg") || filename.endsWith(".jpeg")) contentType = "image/jpeg";
                else contentType = "application/octet-stream";
            }

            // Validation : taille max 10 Mo
            if (fichier.getSize() > 10 * 1024 * 1024) {
                throw new RuntimeException("Fichier trop volumineux : " + fichier.getOriginalFilename() + 
                    ". La taille maximale est de 10 Mo.");
            }

            PieceJointe pj = new PieceJointe();
            pj.setNomFichier(fichier.getOriginalFilename());
            pj.setTypeFichier(contentType);
            pj.setTaille(fichier.getSize());
            pj.setDonnees(fichier.getBytes()); // ← Stockage des octets bruts en LONGBLOB
            pj.setAnnonce(annonce);

            PieceJointe saved = pieceJointeRepository.save(pj);
            resultats.add(toDTO(saved));
        }

        return resultats;
    }

    /**
     * Liste les métadonnées des pièces jointes d'une annonce (sans les octets).
     */
    public List<PieceJointeDTO> listerParAnnonce(Long annonceId) {
        return pieceJointeRepository.findByAnnonceId(annonceId)
                .stream()
                .map(this::toDTO)
                .toList();
    }

    /**
     * Téléchargement complet (métadonnées + octets) pour streamer la réponse HTTP.
     */
    public FichierData telecharger(Long fileId) {
        PieceJointe pj = pieceJointeRepository.findById(fileId)
                .orElseThrow(() -> new RuntimeException("Fichier introuvable : " + fileId));
        return new FichierData(pj.getNomFichier(), pj.getTypeFichier(), pj.getDonnees());
    }

    /**
     * Suppression d'une pièce jointe.
     */
    public void supprimer(Long fileId) {
        if (!pieceJointeRepository.existsById(fileId)) {
            throw new RuntimeException("Fichier introuvable : " + fileId);
        }
        pieceJointeRepository.deleteById(fileId);
    }

    // Conversions

    private PieceJointeDTO toDTO(PieceJointe pj) {
        return new PieceJointeDTO(
                pj.getId(),
                pj.getNomFichier(),
                pj.getTypeFichier(),
                pj.getTaille(),
                pj.getDateUpload()
        );
    }

    /**
     * Record interne pour transporter les octets d'un fichier vers le contrôleur HTTP.
     */
    public record FichierData(String nomFichier, String typeFichier, byte[] donnees) {}
}
