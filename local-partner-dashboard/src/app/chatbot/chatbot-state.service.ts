import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Conversation, ChatBubble } from './chatbot.model';

const STORAGE_KEY = 'chatbot_conversations';

@Injectable({
  providedIn: 'root'
})
export class ChatbotStateService {
  private isOpenSubject = new BehaviorSubject<boolean>(false);
  isOpen$ = this.isOpenSubject.asObservable();

  private currentRoleSubject = new BehaviorSubject<string | null>(null);
  currentRole$ = this.currentRoleSubject.asObservable();

  private conversationsSubject = new BehaviorSubject<Conversation[]>([]);
  conversations$ = this.conversationsSubject.asObservable();

  private activeConversationIdSubject = new BehaviorSubject<string | null>(null);
  activeConversationId$ = this.activeConversationIdSubject.asObservable();

  constructor() {
    this.loadFromStorage();
  }

  toggle(): void {
    this.isOpenSubject.next(!this.isOpenSubject.value);
  }

  open(): void {
    this.isOpenSubject.next(true);
  }

  close(): void {
    this.isOpenSubject.next(false);
  }

  setRole(role: string | null): void {
    this.currentRoleSubject.next(role);
  }

  getCurrentRole(): string | null {
    return this.currentRoleSubject.value;
  }

  // ── Conversation history ──────────────────────────────────

  private loadFromStorage(): void {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const conversations: Conversation[] = JSON.parse(raw);
        this.conversationsSubject.next(conversations);
        if (conversations.length > 0) {
          this.activeConversationIdSubject.next(conversations[0].id);
        }
      }
    } catch (e) {
      console.error('Failed to load chatbot conversations from storage', e);
    }
  }

  private saveToStorage(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.conversationsSubject.value));
    } catch (e) {
      console.error('Failed to save chatbot conversations to storage', e);
    }
  }

  getConversations(): Conversation[] {
    return this.conversationsSubject.value;
  }

  getActiveConversationId(): string | null {
    return this.activeConversationIdSubject.value;
  }

  getActiveConversation(): Conversation | undefined {
    const id = this.activeConversationIdSubject.value;
    return this.conversationsSubject.value.find(c => c.id === id);
  }

  createConversation(initialMessages: ChatBubble[] = []): string {
    const id = 'conv-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8);
    const now = Date.now();
    const newConversation: Conversation = {
      id,
      name: 'Nouvelle conversation',
      messages: initialMessages,
      createdAt: now,
      lastUpdated: now
    };
    const updated = [newConversation, ...this.conversationsSubject.value];
    this.conversationsSubject.next(updated);
    this.activeConversationIdSubject.next(id);
    this.saveToStorage();
    return id;
  }

  switchConversation(id: string): void {
    this.activeConversationIdSubject.next(id);
  }

  renameConversation(id: string, name: string): void {
    const updated = this.conversationsSubject.value.map(c =>
      c.id === id ? { ...c, name } : c
    );
    this.conversationsSubject.next(updated);
    this.saveToStorage();
  }

  deleteConversation(id: string): void {
    const remaining = this.conversationsSubject.value.filter(c => c.id !== id);
    this.conversationsSubject.next(remaining);
    if (this.activeConversationIdSubject.value === id) {
      this.activeConversationIdSubject.next(remaining.length > 0 ? remaining[0].id : null);
    }
    this.saveToStorage();
  }

  updateMessages(id: string, messages: ChatBubble[]): void {
    const updated = this.conversationsSubject.value.map(c =>
      c.id === id ? { ...c, messages, lastUpdated: Date.now() } : c
    );
    this.conversationsSubject.next(updated);
    this.saveToStorage();
  }

  renameIfDefault(id: string, newName: string): void {
    const conv = this.conversationsSubject.value.find(c => c.id === id);
    if (conv && conv.name === 'Nouvelle conversation') {
      this.renameConversation(id, newName);
    }
  }
}
