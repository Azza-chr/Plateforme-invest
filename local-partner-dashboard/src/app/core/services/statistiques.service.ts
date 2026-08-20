import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DashboardStats, StatistiquesVisibilite } from '../models/stats.model';

@Injectable({
 providedIn: 'root',
})
export class StatistiquesService {
 private apiUrl = '/api/local-partner';

 constructor(private http: HttpClient) {}

 getDashboardStats(): Observable<DashboardStats> {
  return this.http.get<DashboardStats>(`${this.apiUrl}/dashboard`);
 }

 getStatistiques(): Observable<StatistiquesVisibilite> {
  return this.http.get<StatistiquesVisibilite>(`${this.apiUrl}/statistiques`);
 }
}
