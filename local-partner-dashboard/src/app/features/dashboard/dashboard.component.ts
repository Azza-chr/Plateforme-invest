import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StatistiquesService } from '../../core/services/statistiques.service';
import { AnnonceService } from '../../core/services/annonce.service';
import { DashboardStats } from '../../core/models/stats.model';
import { Annonce, TypeAnnonce, StatutAnnonce } from '../../core/models/annonce.model';
import { DatePipe } from '@angular/common';
import { CardMetriqueComponent } from '../../shared/card-metrique/card-metrique.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, DatePipe, CardMetriqueComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent implements OnInit {
  stats: DashboardStats = {
    annoncesActives: 0,
    annoncesEnAttente: 0,
    leadsduMois: 0,
    vuesTotales: 0,
  };

  annonces: Annonce[] = [];
  toastMessage = '';
  toastType: 'success' | 'error' = 'success';
  toastTimer: any;

  constructor(
    private statsService: StatistiquesService,
    private annonceService: AnnonceService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.chargerDonnees();
  }

  chargerDonnees(): void {
    this.statsService.getDashboardStats().subscribe({
      next: (data) => (this.stats = data),
      error: (err) => console.error('Erreur stats', err)
    });

    this.annonceService.getAnnonces().subscribe({
      next: (data) => (this.annonces = data),
      error: (err) => console.error('Erreur annonces', err)
    });
  }

  getTypeLabel(type: TypeAnnonce): string {
    const labels: Record<TypeAnnonce, string> = {
      investissement: 'Investissement',
      collaboration: 'Collaboration',
      tourisme: 'Tourisme',
    };
    return labels[type] || type;
  }

  getStatutLabel(statut: StatutAnnonce): string {
    const labels: Record<StatutAnnonce, string> = {
      brouillon: 'Brouillon',
      en_attente: 'En attente',
      publiee: 'Publiée',
      rejetee: 'Rejetée',
      archivee: 'Archivée',
    };
    return labels[statut] || statut;
  }

  archiver(annonce: Annonce, event?: Event): void {
    if (event) {
      event.stopPropagation();
      event.preventDefault();
    }
    this.annonceService.archiver(annonce.id!).subscribe({
      next: () => {
        this.chargerDonnees();
        this.showToast('Annonce archivée avec succès.', 'success');
      },
      error: (err) => {
        console.error('Erreur archivage', err);
        this.showToast('Erreur lors de l\'archivage.', 'error');
      }
    });
  }

  soumettre(annonce: Annonce, event?: Event): void {
    if (event) {
      event.stopPropagation();
      event.preventDefault();
    }
    this.annonceService.soumettre(annonce.id!).subscribe({
      next: () => {
        this.chargerDonnees();
        this.showToast('Annonce soumise pour validation.', 'success');
      },
      error: (err) => {
        console.error('Erreur soumission', err);
        this.showToast('Erreur lors de la soumission.', 'error');
      }
    });
  }

  simulerValidation(annonce: Annonce, approuver: boolean, event?: Event): void {
    if (event) {
      event.stopPropagation();
      event.preventDefault();
    }
    if (approuver) {
      this.annonceService.approuver(annonce.id!).subscribe({
        next: () => {
          this.chargerDonnees();
          this.showToast('Annonce approuvée avec succès.', 'success');
        },
        error: (err) => {
          console.error(err);
          this.showToast('Erreur lors de la validation.', 'error');
        }
      });
    } else {
      const motif = prompt('Entrez le motif du rejet :') || 'Dossier incomplet.';
      this.annonceService.rejeter(annonce.id!, motif).subscribe({
        next: () => {
          this.chargerDonnees();
          this.showToast('Annonce rejetée.', 'success');
        },
        error: (err) => {
          console.error(err);
          this.showToast('Erreur lors du rejet.', 'error');
        }
      });
    }
  }

  showToast(message: string, type: 'success' | 'error'): void {
    this.toastMessage = message;
    this.toastType = type;
    this.cd.detectChanges();
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.toastMessage = '';
      this.cd.detectChanges();
    }, 3500);
  }
}
