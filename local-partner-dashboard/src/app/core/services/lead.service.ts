import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Lead, StatutLead } from '../models/lead.model';

@Injectable({
 providedIn: 'root',
})
export class LeadService {
 private apiUrl = '/api/local-partner/leads';

 constructor(private http: HttpClient) {}

 private mapLead(l: any): Lead {
  return {
   ...l,
   statut: l.statut ? (l.statut.toLowerCase() as StatutLead) : 'nouveau',
   dateContact: l.dateContact ? new Date(l.dateContact) : new Date(),
  };
 }

 getLeads(): Observable<Lead[]> {
  return this.http.get<any[]>(this.apiUrl).pipe(
   map((list) => list.map((l) => this.mapLead(l)))
  );
 }

 updateStatut(id: number, statut: string): Observable<Lead> {
  const backendStatut = statut.toUpperCase();
  return this.http.patch<any>(`${this.apiUrl}/${id}/statut?statut=${backendStatut}`, {}).pipe(
   map((l) => this.mapLead(l))
  );
 }
}
