import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatistiquesService } from '../../core/services/statistiques.service';
import { AnnonceService } from '../../core/services/annonce.service';
import { StatistiquesVisibilite } from '../../core/models/stats.model';
import { Annonce } from '../../core/models/annonce.model';
import { GraphiqueVisibiliteComponent } from '../../shared/graphique-visibilite/graphique-visibilite.component';

@Component({
 selector: 'app-statistiques',
 standalone: true,
 imports: [CommonModule, GraphiqueVisibiliteComponent],
 templateUrl: './statistiques.component.html',
 styleUrls: ['./statistiques.component.css'],
})
export class StatistiquesComponent implements OnInit {
 stats: StatistiquesVisibilite = {
  vues30Jours: [],
  totalVues: 0,
  totalLeads: 0,
  tauxConversion: 0,
  leadsParAnnonce: [],
  leadsParType: []
 };

 annonces: Annonce[] = [];
 annonceLaPlusVue: Annonce | null = null;
 maxVues: number = 1;

 constructor(
  private statsService: StatistiquesService,
  private annonceService: AnnonceService
 ) {}

 ngOnInit(): void {
  this.statsService.getStatistiques().subscribe({
   next: (data) => {
    this.stats = data;
   },
   error: (err) => console.error('Erreur chargement statistiques', err),
  });

  this.annonceService.getAnnonces().subscribe({
   next: (data) => {
    this.annonces = data;
    if (data && data.length > 0) {
     // Find the most viewed announcement
     this.annonceLaPlusVue = data.reduce((prev, current) => (prev.vues > current.vues) ? prev : current);
     this.maxVues = Math.max(...data.map(a => a.vues), 1);
    }
   },
   error: (err) => console.error('Erreur chargement annonces', err),
  });
 }

 getAnnonceVues(id: number, avoidZero: boolean = false): number {
  const a = this.annonces.find(item => item.id === id);
  if (!a) return avoidZero ? 1 : 0;
  return avoidZero && a.vues === 0 ? 1 : a.vues;
 }
}
