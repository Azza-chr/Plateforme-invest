import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ChatbotStats, ChatbotLogEntry, NewResponsePayload } from './admin.model';

@Injectable({
  providedIn: 'root'
})
export class AdminStatsService {
  private readonly baseUrl = 'http://localhost:8080/api/admin/chatbot';

  constructor(private http: HttpClient) {}

  getStats(): Observable<ChatbotStats> {
    return this.http.get<ChatbotStats>(`${this.baseUrl}/statistiques`);
  }

  getMessagesNonTraites(): Observable<ChatbotLogEntry[]> {
    return this.http.get<ChatbotLogEntry[]>(`${this.baseUrl}/messages-non-traites`);
  }

  ajouterReponse(payload: NewResponsePayload): Observable<ChatbotLogEntry> {
    return this.http.post<ChatbotLogEntry>(`${this.baseUrl}/reponse`, payload);
  }
}