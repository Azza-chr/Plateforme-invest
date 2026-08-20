export interface PieceJointe {
  id: number;
  nomFichier: string;
  typeFichier: string;
  taille: number;
  dateUpload: string;
}

export type TypeAnnonce = 'investissement' | 'collaboration' | 'tourisme';

export type StatutAnnonce =
 | 'brouillon'
 | 'en_attente'
 | 'publiee'
 | 'rejetee'
 | 'archivee';

export interface Annonce {
 id: number;
 titre: string;
 description: string;
 type: TypeAnnonce;
 statut: StatutAnnonce;
 secteur: string;
 region: string;
 contact: string;
 dateCreation: Date;
 dateModification?: Date;
 motifRejet?: string;    // Rempli par l'admin si statut = 'rejetee'
 vues: number;        // Nombre de fois que l'annonce a été vue

 // Champs spécifiques : Investissement 
 montantRecherche?: number; // En TND (dinars tunisiens)
 roiEstime?: number;     // En pourcentage (ex: 15 = 15%)
 dureeProjet?: number;    // En mois

 // Champs spécifiques : Collaboration 
 typeCollaboration?: string; // Ex: "Joint-venture", "Sous-traitance"
 profilRecherche?: string;  // Description du partenaire recherché

 // Champs spécifiques : Tourisme 
 typeProjetTouristique?: string; // Ex: "Hôtel", "Éco-tourisme"
 capaciteAccueil?: number;    // Nombre de personnes

 // Pièces jointes
 piecesJointes?: PieceJointe[];

 // Boost (service de visibilité)
 boosteJusquAu?: string; // ISO datetime — null si non boostée
}
