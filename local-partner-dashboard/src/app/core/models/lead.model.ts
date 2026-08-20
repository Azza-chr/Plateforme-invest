export type StatutLead = 'nouveau' | 'contacte' | 'en_negociation';

export interface Lead {
 id: number;
 investisseurNom: string;
 investisseurEmail: string;
 investisseurPays: string;  // Pays d'origine de l'investisseur
 statut: StatutLead;
 annonceId: number;      // ID de l'annonce qui a généré ce lead
 annonceTitre: string;    // Titre de l'annonce (dénormalisé pour l'affichage)
 dateContact: Date;      // Date à laquelle l'investisseur a montré son intérêt
 message?: string;      // Message initial de l'investisseur
}
