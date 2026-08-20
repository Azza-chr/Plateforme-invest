import { Component, Input, OnChanges, SimpleChanges, PLATFORM_ID, Inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-card-metrique',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card-metrique.component.html',
  styleUrls: ['./card-metrique.component.css']
})
export class CardMetriqueComponent implements OnChanges {
  @Input() titre = '';
  @Input() valeur = 0;
  @Input() icone = '';
  @Input() classeCouleur = '';
  @Input() trendText = '';
  @Input() trendClass = '';

  valeurAffichee = 0;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['valeur']) {
      const prev = changes['valeur'].previousValue || 0;
      const curr = changes['valeur'].currentValue || 0;
      if (isPlatformBrowser(this.platformId)) {
        this.animerCompteur(prev, curr);
      } else {
        this.valeurAffichee = curr;
      }
    }
  }

  private animerCompteur(debut: number, fin: number): void {
    const duree = 800; // ms
    const pas = 30; // ms
    const totalPas = duree / pas;
    const increment = (fin - debut) / totalPas;
    
    let pasActuel = 0;
    this.valeurAffichee = debut;

    const timer = setInterval(() => {
      pasActuel++;
      this.valeurAffichee = Math.round(debut + increment * pasActuel);
      if (pasActuel >= totalPas) {
        this.valeurAffichee = fin;
        clearInterval(timer);
      }
    }, pas);
  }
}
