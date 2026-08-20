import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LeadService } from '../../core/services/lead.service';
import { AnnonceService } from '../../core/services/annonce.service';
import { StatistiquesService } from '../../core/services/statistiques.service';
import { Lead, StatutLead } from '../../core/models/lead.model';
import { Annonce } from '../../core/models/annonce.model';
import { LeadsParType } from '../../core/models/stats.model';

interface LeadStat {
  annonceTitre: string;
  annonceType: string;
  annonceId: number;
  count: number;
  max: number;
  pct: number;
  vues: number;
  conversion: number;
}

@Component({
  selector: 'app-leads',
  standalone: true,
  imports: [CommonModule, DatePipe, FormsModule],
  templateUrl: './leads.component.html',
  styleUrls: ['./leads.component.css'],
})
export class LeadsComponent implements OnInit {
  leads: Lead[] = [];
  filteredLeads: Lead[] = [];
  annonces: Annonce[] = [];
  filtreStatut: string = 'tous';
  filtreAnnonce: number = 0;
  leadMessageOuvert: number | null = null;
  leadsParAnnonce: LeadStat[] = [];
  leadsParType: LeadsParType[] = [];

  // Statistiques synthèse
  totalLeads = 0;
  nouveaux = 0;
  enNegociation = 0;

  // Modale messagerie
  leadPourMessage: Lead | null = null;
  messageTexte: string = '';
  messageSujet: string = '';
  messageEnvoye: boolean = false;

  // Toast
  toastMessage: string = '';
  toastType: 'success' | 'error' = 'success';
  private toastTimer: any;

  constructor(
    private leadService: LeadService,
    private annonceService: AnnonceService,
    private statistiquesService: StatistiquesService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.chargerDonnees();
  }

  chargerDonnees(): void {
    this.statistiquesService.getStatistiques().subscribe({
      next: (stats) => {
        this.leadsParType = stats.leadsParType || [];
      }
    });

    // Load annonces first so that stats calculation has the data it needs
    this.annonceService.getAnnonces().subscribe({
      next: (annoncesData) => {
        this.annonces = annoncesData;

        this.leadService.getLeads().subscribe({
          next: (data) => {
            // Les statuts sont déjà normalisés en minuscules par LeadService.mapLead()
            this.leads = data;
            this.filtrer();
            this.calculerStats();
            this.totalLeads = this.leads.length;
            this.nouveaux = this.leads.filter(l => l.statut === 'nouveau').length;
            this.enNegociation = this.leads.filter(l => l.statut === 'en_negociation').length;
          },
          error: (err) => {
            console.error('Erreur chargement leads', err);
            this.showToast('Erreur lors du chargement des leads.', 'error');
          },
        });
      },
      error: (err) => console.error('Erreur chargement annonces pour leads', err),
    });
  }

  filtrer(): void {
    this.filteredLeads = this.leads.filter((l) => {
      const matchStatut = this.filtreStatut === 'tous' || l.statut === this.filtreStatut;
      const matchAnnonce = this.filtreAnnonce === 0 || l.annonceId === this.filtreAnnonce;
      return matchStatut && matchAnnonce;
    });
  }

  setFiltreStatut(statut: string): void {
    this.filtreStatut = statut;
    this.filtrer();
  }

  setFiltreAnnonce(annonceId: number): void {
    this.filtreAnnonce = annonceId;
    this.filtrer();
  }

  marquerContacte(lead: Lead, event?: Event): void {
    if (event) { event.stopPropagation(); event.preventDefault(); }
    this.leadService.updateStatut(lead.id, 'contacte').subscribe({
      next: () => { this.chargerDonnees(); this.showToast(`${lead.investisseurNom} marqué comme contacté.`, 'success'); },
      error: (err) => { console.error(err); this.showToast('Erreur lors de la mise à jour.', 'error'); },
    });
  }

  marquerEnNegociation(lead: Lead, event?: Event): void {
    if (event) { event.stopPropagation(); event.preventDefault(); }
    this.leadService.updateStatut(lead.id, 'en_negociation').subscribe({
      next: () => { this.chargerDonnees(); this.showToast(`${lead.investisseurNom} est maintenant en négociation.`, 'success'); },
      error: (err) => { console.error(err); this.showToast('Erreur lors de la mise à jour.', 'error'); },
    });
  }

  toggleMessage(leadId: number, event?: Event): void {
    if (event) { event.stopPropagation(); event.preventDefault(); }
    this.leadMessageOuvert = this.leadMessageOuvert === leadId ? null : leadId;
    this.cd.detectChanges();
  }

  // Modale de messagerie
  ouvrirMessagerie(lead: Lead, event: Event): void {
    event.stopPropagation();
    event.preventDefault();
    this.leadPourMessage = lead;
    this.messageEnvoye = false;
    this.messageSujet = `Tunisia Invest — Réponse à votre intérêt pour : ${lead.annonceTitre}`;
    this.messageTexte = `Bonjour ${lead.investisseurNom},\n\nNous avons bien reçu votre manifestation d'intérêt pour notre annonce "${lead.annonceTitre}".\n\nNous serions ravis de discuter des détails de cette opportunité avec vous.\n\nCordialement,\nL'équipe Tunisia Invest`;
    this.cd.detectChanges();
  }

  fermerMessagerie(): void {
    this.leadPourMessage = null;
    this.messageEnvoye = false;
    this.cd.detectChanges();
  }

  envoyerMessage(): void {
    if (!this.leadPourMessage) return;
    const subject = encodeURIComponent(this.messageSujet);
    const body = encodeURIComponent(this.messageTexte);
    window.open(`mailto:${this.leadPourMessage.investisseurEmail}?subject=${subject}&body=${body}`, '_blank');

    this.leadService.updateStatut(this.leadPourMessage.id, 'contacte').subscribe({
      next: () => {
        this.messageEnvoye = true;
        this.chargerDonnees();
        this.showToast(`Message envoyé à ${this.leadPourMessage!.investisseurNom}.`, 'success');
        this.cd.detectChanges();
        setTimeout(() => this.fermerMessagerie(), 1800);
      },
      error: () => {
        this.messageEnvoye = true;
        this.cd.detectChanges();
      }
    });
  }

  // Statistiques liées avec annonces
  calculerStats(): void {
    const map = new Map<string, { count: number; type: string; id: number }>();
    
    // Initialiser avec toutes les annonces du partenaire pour qu'elles s'affichent toutes (même avec 0 leads)
    (this.annonces || []).forEach((a) => {
      map.set(a.titre, { count: 0, type: a.type, id: a.id });
    });

    (this.leads || []).forEach((l) => {
      const key = l.annonceTitre;
      const existing = map.get(key);
      if (existing) {
        map.set(key, { ...existing, count: existing.count + 1 });
      } else {
        const type = this.annonces.find(a => a.id === l.annonceId)?.type || 'investissement';
        map.set(key, { count: 1, type, id: l.annonceId });
      }
    });

    const allCounts = Array.from(map.values()).map(v => v.count);
    const maxCount = allCounts.length > 0 ? Math.max(...allCounts) : 1;
    const safeMaxCount = maxCount > 0 ? maxCount : 1;

    this.leadsParAnnonce = Array.from(map.entries())
      .map(([annonceTitre, { count, type, id }]) => {
        const annonce = this.annonces.find(a => a.id === id);
        const vues = annonce?.vues ?? 0;
        const safeVues = vues > 0 ? vues : 1;
        const conversion = Math.round((count / safeVues) * 1000) / 10;
        return {
          annonceTitre,
          annonceType: type,
          annonceId: id,
          count,
          max: safeMaxCount,
          pct: Math.round((count / safeMaxCount) * 100),
          vues,
          conversion,
        };
      })
      .sort((a, b) => b.count - a.count || b.vues - a.vues); // Trier par nombre de leads, puis de vues
  }

  getStatutLabel(statut: StatutLead): string {
    const labels: Record<StatutLead, string> = {
      nouveau: 'Nouveau',
      contacte: 'Contacté',
      en_negociation: 'En négociation',
    };
    return labels[statut] || statut;
  }

  getStatutIcon(statut: StatutLead): string {
    const icons: Record<StatutLead, string> = {
      nouveau: 'bi-star-fill',
      contacte: 'bi-telephone-fill',
      en_negociation: 'bi-people-fill',
    };
    return icons[statut] || 'bi-circle';
  }

  getTypeIcon(type: string): string {
    const icons: Record<string, string> = {
      investissement: 'bi-graph-up-arrow',
      collaboration: 'bi-people-fill',
      tourisme: 'bi-geo-alt-fill',
    };
    return icons[type] || 'bi-tag';
  }

  get totalLeadsTypes(): number {
    return (this.leadsParType || []).reduce((sum, item) => sum + item.nombreLeads, 0);
  }

  getTypeColor(type: string): string {
    const t = (type || '').toLowerCase();
    if (t.includes('invest')) return '#3b82f6';
    if (t.includes('collab')) return '#10b981';
    if (t.includes('touris')) return '#f59e0b';
    return '#8b5cf6';
  }

  getPieGradient(): string {
    const total = this.totalLeadsTypes;
    if (!total || total === 0) return 'conic-gradient(#e5e7eb 0% 100%)';
    
    let currentPct = 0;
    const parts: string[] = [];
    
    (this.leadsParType || []).forEach(item => {
      const pct = (item.nombreLeads / total) * 100;
      const color = this.getTypeColor(item.typeAnnonce);
      parts.push(`${color} ${currentPct}% ${currentPct + pct}%`);
      currentPct += pct;
    });
    
    return `conic-gradient(${parts.join(', ')})`;
  }

  showToast(message: string, type: 'success' | 'error'): void {
    this.toastMessage = message;
    this.toastType = type;
    this.cd.detectChanges();
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => { this.toastMessage = ''; this.cd.detectChanges(); }, 3500);
  }
}
