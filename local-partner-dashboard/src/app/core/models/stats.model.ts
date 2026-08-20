export interface VueParJour {
  date: string;
  vues: number;
}

export interface StatistiquesVisibilite {
  vues30Jours: VueParJour[];
  totalVues: number;
  totalLeads: number;
  tauxConversion: number;
  leadsParAnnonce: LeadsParAnnonce[];
  leadsParType: LeadsParType[];
}

export interface LeadsParAnnonce {
  annonceId: number;
  annonceTitre: string;
  nombreLeads: number;
}

export interface LeadsParType {
  typeAnnonce: string;
  nombreLeads: number;
}

export interface DashboardStats {
  annoncesActives: number;
  annoncesEnAttente: number;
  leadsduMois: number;
  vuesTotales: number;
}

export interface Profil {
  id: number;
  nomEntreprise: string;
  email: string;
  telephone: string;
  adresse: string;
  ville: string;
  secteurActivite: string;
  siteWeb?: string;
  description?: string;
  logoUrl?: string;
  certifie: boolean;
  dateInscription: Date;
}
