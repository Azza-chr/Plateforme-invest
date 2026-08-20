package tn.tunisiainvest.localpartner.entity;

/**
 * Cycle de vie d'une annonce :
 *   BROUILLON → EN_ATTENTE → PUBLIEE (ou REJETEE) → ARCHIVEE
 */
public enum StatutAnnonce {
    BROUILLON,
    EN_ATTENTE,
    PUBLIEE,
    REJETEE,
    ARCHIVEE
}
