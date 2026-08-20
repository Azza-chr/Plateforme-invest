import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AnnonceService } from '../../core/services/annonce.service';
import { Annonce, TypeAnnonce, StatutAnnonce, PieceJointe } from '../../core/models/annonce.model';

@Component({
  selector: 'app-annonce-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, DatePipe, DecimalPipe],
  templateUrl: './annonce-detail.component.html',
  styleUrls: ['./annonce-detail.component.css']
})
export class AnnonceDetailComponent implements OnInit {
  annonce: Annonce | null = null;
  piecesJointes: PieceJointe[] = [];
  showMotif: boolean = false;
  loading: boolean = true;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private annonceService: AnnonceService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    const motifParam = this.route.snapshot.queryParamMap.get('motif');

    if (motifParam === 'true') {
      this.showMotif = true;
    }

    if (id) {
      this.annonceService.getAnnonceById(+id).subscribe({
        next: (data) => {
          this.annonce = data;
          this.loading = false;
          // Charger les pièces jointes
          this.annonceService.getPiecesJointes(+id).subscribe({
            next: (pj) => this.piecesJointes = pj,
            error: () => {} // silencieux
          });
        },
        error: (err) => {
          console.error(err);
          this.error = "Impossible de charger les détails de l'annonce.";
          this.loading = false;
        }
      });
    } else {
      this.error = "ID d'annonce invalide.";
      this.loading = false;
    }
  }

  getStatutLabel(statut: string | undefined): string {
    if (!statut) return '';
    const labels: Record<string, string> = {
      brouillon: 'Brouillon',
      en_attente: 'En attente',
      publiee: 'Publiée',
      rejetee: 'Rejetée',
      archivee: 'Archivée',
    };
    return labels[statut] || statut;
  }

  getTypeLabel(type: string | undefined): string {
    if (!type) return '';
    const labels: Record<string, string> = {
      investissement: 'Investissement',
      collaboration: 'Collaboration',
      tourisme: 'Tourisme',
    };
    return labels[type] || type;
  }

  getTypeIcon(type: string | undefined): string {
    const icons: Record<string, string> = {
      investissement: 'bi-graph-up-arrow',
      collaboration: 'bi-people-fill',
      tourisme: 'bi-geo-alt-fill',
    };
    return icons[type || ''] || 'bi-tag';
  }

  getFileIcon(typeFichier: string): string {
    if (typeFichier === 'application/pdf') return 'bi-file-earmark-pdf-fill';
    if (typeFichier.startsWith('image/')) return 'bi-file-earmark-image-fill';
    return 'bi-file-earmark-fill';
  }

  formatTaille(bytes: number): string {
    if (bytes < 1024) return bytes + ' o';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' Ko';
    return (bytes / (1024 * 1024)).toFixed(1) + ' Mo';
  }

  getDownloadUrl(fileId: number): string {
    return this.annonceService.getDownloadUrl(fileId);
  }

  supprimerFichier(fileId: number): void {
    if (!confirm('Supprimer ce fichier ?')) return;
    this.annonceService.supprimerFichier(fileId).subscribe({
      next: () => {
        this.piecesJointes = this.piecesJointes.filter(p => p.id !== fileId);
      }
    });
  }
}
