import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnnonceService } from '../../../core/services/annonce.service';

@Component({
  selector: 'app-apercu-annonce',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './apercu-annonce.component.html',
  styleUrls: ['./apercu-annonce.component.css']
})
export class ApercuAnnonceComponent implements OnChanges {
  @Input() annonce: any;
  @Output() retour = new EventEmitter<void>();
  @Output() soumettre = new EventEmitter<void>();

  constructor(private annonceService: AnnonceService) {}

  /**
   * Déclenché à chaque fois qu'une annonce est affichée dans l'aperçu.
   * On enregistre la vue côté backend (fire-and-forget, silencieux en cas d'erreur).
   * Note : ici c'est le partenaire qui ouvre son propre aperçu —
   * en production, ce même appel sera fait depuis la page publique de l'annonce
   * visible par les investisseurs.
   */
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['annonce'] && this.annonce?.id) {
      this.annonceService.enregistrerVue(this.annonce.id);
    }
  }

  getTypeLabel(type: string): string {
    const labels: Record<string, string> = {
      investissement: 'Investissement',
      collaboration: 'Collaboration',
      tourisme: 'Tourisme',
    };
    return labels[type] || type;
  }

  peutSoumettre(): boolean {
    if (!this.annonce) return false;
    return this.annonce.statut !== 'en_attente';
  }

  onRetour(): void { this.retour.emit(); }
  onSoumettre(): void { this.soumettre.emit(); }
}
