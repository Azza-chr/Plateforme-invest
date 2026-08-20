import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfilService } from '../../core/services/profil.service';
import { AnnonceService } from '../../core/services/annonce.service';
import { Profil } from '../../core/models/stats.model';
import { Annonce } from '../../core/models/annonce.model';

@Component({
 selector: 'app-services',
 standalone: true,
 imports: [CommonModule],
 templateUrl: './services.component.html',
 styleUrls: ['./services.component.css'],
})
export class ServicesComponent implements OnInit {
 profil!: Profil;
 annoncesBoostees: Annonce[] = [];
 toastMessage = '';
 toastType: 'success' | 'error' | 'info' = 'success';
 toastVisible = false;
 private toastTimer: any;

 constructor(
  private profilService: ProfilService,
  private annonceService: AnnonceService
 ) {}

 ngOnInit(): void {
  this.profilService.getProfil().subscribe((p) => (this.profil = p));
  this.annonceService.getAnnonces().subscribe((list) => {
   const now = new Date();
   // Filtre les annonces réellement boostées : boosteJusquAu existe ET est dans le futur
   this.annoncesBoostees = list.filter(
    (a) => a.boosteJusquAu != null && new Date(a.boosteJusquAu) > now
   );
  });
 }

 /** Calcule le nombre de jours restants avant expiration du boost */
 joursRestants(boosteJusquAu: string): number {
  const expiration = new Date(boosteJusquAu);
  const maintenant = new Date();
  const diffMs = expiration.getTime() - maintenant.getTime();
  return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
 }

 boosterAnnonce(): void {
  this.showToast(
   'Redirection vers la passerelle de paiement Tunisia Invest — Fonctionnalité disponible en Phase 2.',
   'info'
  );
 }

 demanderCertif(): void {
  this.showToast(
   'Votre demande de Badge Partenaire Certifié a été soumise avec succès. Vous serez contacté sous 3 à 5 jours ouvrés.',
   'success'
  );
 }

 showToast(message: string, type: 'success' | 'error' | 'info'): void {
  if (this.toastTimer) clearTimeout(this.toastTimer);
  this.toastMessage = message;
  this.toastType = type;
  this.toastVisible = true;
  this.toastTimer = setTimeout(() => (this.toastVisible = false), 5000);
 }

 closeToast(): void {
  this.toastVisible = false;
 }
}
