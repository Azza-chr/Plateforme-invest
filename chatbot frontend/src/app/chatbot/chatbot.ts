import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ChatbotMessageRequest, ChatbotReply } from './chatbot.model';

@Injectable({
  providedIn: 'root'
})
export class ChatbotService {
  private readonly apiUrl = 'http://localhost:8080/api/chatbot/message';

  constructor(private http: HttpClient) {}

  sendMessage(text: string, role: string | null, language: string): Observable<ChatbotReply> {
    const requestBody: ChatbotMessageRequest = { text, role, language };
    return this.http.post<ChatbotReply>(this.apiUrl, requestBody);
  }
}