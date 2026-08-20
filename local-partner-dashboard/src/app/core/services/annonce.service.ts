import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Annonce, TypeAnnonce, StatutAnnonce, PieceJointe } from '../models/annonce.model';

@Injectable({
 providedIn: 'root',
})
export class AnnonceService {
 private apiUrl = '/api/local-partner/annonces';

 constructor(private http: HttpClient) {}

 private mapAnnonce(a: any): Annonce {
  return {
   ...a,
   type: a.type ? (a.type.toLowerCase() as TypeAnnonce) : 'investissement',
   statut: a.statut ? (a.statut.toLowerCase() as StatutAnnonce) : 'brouillon',
   dateCreation: a.dateCreation ? new Date(a.dateCreation) : new Date(),
   dateModification: a.dateModification ? new Date(a.dateModification) : undefined,
  };
 }

 private mapToBackend(annonce: Partial<Annonce>): any {
  const payload: any = { ...annonce };
  if (payload.type) payload.type = payload.type.toUpperCase();
  if (payload.statut) payload.statut = payload.statut.toUpperCase();
  delete payload.piecesJointes;
  return payload;
 }

 getAnnonces(): Observable<Annonce[]> {
  return this.http.get<any[]>(this.apiUrl).pipe(
   map((list) => list.map((a) => this.mapAnnonce(a)))
  );
 }

 getAnnonceById(id: number): Observable<Annonce> {
  return this.http.get<any>(`${this.apiUrl}/${id}`).pipe(
   map((a) => this.mapAnnonce(a))
  );
 }

 creerAnnonce(annonce: Partial<Annonce>): Observable<Annonce> {
  return this.http.post<any>(this.apiUrl, this.mapToBackend(annonce)).pipe(
   map((a) => this.mapAnnonce(a))
  );
 }

 modifierAnnonce(id: number, annonce: Partial<Annonce>): Observable<Annonce> {
  return this.http.put<any>(`${this.apiUrl}/${id}`, this.mapToBackend(annonce)).pipe(
   map((a) => this.mapAnnonce(a))
  );
 }

 soumettre(id: number): Observable<Annonce> {
  return this.http.patch<any>(`${this.apiUrl}/${id}/soumettre`, {}).pipe(
   map((a) => this.mapAnnonce(a))
  );
 }

 archiver(id: number): Observable<Annonce> {
  return this.http.patch<any>(`${this.apiUrl}/${id}/archiver`, {}).pipe(
   map((a) => this.mapAnnonce(a))
  );
 }

 supprimer(id: number): Observable<void> {
  return this.http.delete<void>(`${this.apiUrl}/${id}`);
 }

 approuver(id: number): Observable<Annonce> {
  return this.http.patch<any>(`${this.apiUrl}/${id}/approuver`, {}).pipe(
   map((a) => this.mapAnnonce(a))
  );
 }

 rejeter(id: number, motif: string): Observable<Annonce> {
  return this.http.patch<any>(`${this.apiUrl}/${id}/rejeter?motif=${encodeURIComponent(motif)}`, {}).pipe(
   map((a) => this.mapAnnonce(a))
  );
 }

 // Gestion des pièces jointes

 uploadPiecesJointes(annonceId: number, files: FileList): Observable<PieceJointe[]> {
  const formData = new FormData();
  for (let i = 0; i < files.length; i++) {
   formData.append('fichiers', files[i]);
  }
  return this.http.post<PieceJointe[]>(`${this.apiUrl}/${annonceId}/pieces-jointes`, formData);
 }

 getPiecesJointes(annonceId: number): Observable<PieceJointe[]> {
  return this.http.get<PieceJointe[]>(`${this.apiUrl}/${annonceId}/pieces-jointes`);
 }

 supprimerFichier(fileId: number): Observable<void> {
  return this.http.delete<void>(`${this.apiUrl}/pieces-jointes/${fileId}`);
 }

 getDownloadUrl(fileId: number): string {
  return `${this.apiUrl}/pieces-jointes/${fileId}`;
 }

 /**
  * Enregistre une vue sur une annonce.
  * Appelle POST /api/local-partner/annonces/{id}/vue
  * Ce call est silencieux (fire-and-forget) : on s'abonne mais on ignore les erreurs.
  */
 enregistrerVue(annonceId: number): void {
  this.http.post<void>(`${this.apiUrl}/${annonceId}/vue`, {}).subscribe({
   error: (err) => console.warn('[Vue] Impossible d\'enregistrer la vue :', err),
  });
 }
}
