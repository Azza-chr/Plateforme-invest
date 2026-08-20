import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, of } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { Profil } from '../models/stats.model';

@Injectable({
 providedIn: 'root',
})
export class ProfilService {
 private apiUrl = '/api/local-partner/profil';
 private readonly STORAGE_KEY = 'tunisia_invest_profil_mock';

 private defaultMockProfil: Profil = {
  id: 1,
  nomEntreprise: 'Djerba Invest',
  email: 'contact@djerba-invest.tn',
  telephone: '+216 75 000 000',
  adresse: 'Zone Touristique de Midoun',
  ville: 'Djerba',
  secteurActivite: 'Tourisme & Hôtellerie',
  siteWeb: 'https://www.djerba-invest.tn',
  description: "Société tunisienne spécialisée dans le développement de projets touristiques haut de gamme sur l'île de Djerba.",
  certifie: false,
  dateInscription: new Date('2024-03-01'),
 };

 private profilSubject = new BehaviorSubject<Profil>(this.defaultMockProfil);
 public profil$ = this.profilSubject.asObservable();

 constructor(private http: HttpClient) {
  this.chargerProfilBackend();
 }

 private chargerProfilBackend(): void {
  this.http.get<Profil>(this.apiUrl).pipe(
   tap((profil) => this.profilSubject.next(profil)),
   catchError(() => {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    if (saved) {
     this.profilSubject.next(JSON.parse(saved));
    }
    return of(this.defaultMockProfil);
   })
  ).subscribe();
 }

 getProfil(): Observable<Profil> {
  return this.http.get<Profil>(this.apiUrl).pipe(
   tap((profil) => this.profilSubject.next(profil)),
   catchError(() => this.profil$)
  );
 }

 updateProfil(profil: Partial<Profil>): Observable<Profil> {
  return this.http.put<Profil>(this.apiUrl, profil).pipe(
   tap((updated) => {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(updated));
    this.profilSubject.next(updated);
   }),
   catchError(() => {
    const current = this.profilSubject.getValue();
    const updated = { ...current, ...profil };
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(updated));
    this.profilSubject.next(updated);
    return of(updated);
   })
  );
 }
}
