import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { ChatbotService } from '../chatbot';
import { ChatbotStateService } from '../chatbot-state.service';
import { ChatBubble, Conversation } from '../chatbot.model';
import { TRANSLATIONS, ChatbotTranslations } from '../chatbot.translations';

type SupportedLanguage = 'fr' | 'en' | 'ar';

@Component({
  selector: 'app-chatbot-widget',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chatbot-widget.html',
  styleUrl: './chatbot-widget.css'
})
export class ChatbotWidget implements OnInit, OnDestroy {
  isOpen = false;
  isFullscreen = false;
  sidebarCollapsed = false;
  userInput = '';
  isBotTyping = false;
  currentRole: string | null = null;

  currentLanguage: SupportedLanguage = 'fr';
  t: ChatbotTranslations = TRANSLATIONS['fr'];
  availableLanguages: SupportedLanguage[] = ['fr', 'en', 'ar'];

  messages: ChatBubble[] = [];
  suggestions: string[] = [];
  lastUserQuestion = '';
  isRecording = false;
  speechSupported = true;
  private recognition: any;

  conversations: Conversation[] = [];
  activeConversationId: string | null = null;
  renamingId: string | null = null;
  renameInput = '';

  // ── Sidebar resize state ──────────────────────────────────
  sidebarWidth = 280; // default width in px
  private readonly minSidebarWidth = 180;
  private readonly maxSidebarWidth = 480;
  private isResizing = false;
  private resizeMoveHandler = (e: MouseEvent) => this.onResizeMove(e);
  private resizeUpHandler = () => this.onResizeEnd();

  private subscriptions = new Subscription();

  constructor(
    private chatbotService: ChatbotService,
    private stateService: ChatbotStateService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.subscriptions.add(
      this.stateService.isOpen$.subscribe(open => this.isOpen = open)
    );

    this.subscriptions.add(
      this.stateService.currentRole$.subscribe(role => {
        this.currentRole = role;
      })
    );

    this.currentLanguage = this.detectBrowserLanguage();
    this.t = TRANSLATIONS[this.currentLanguage];
    this.suggestions = this.getSuggestions();
    this.initSpeechRecognition();

    this.subscriptions.add(
      this.stateService.conversations$.subscribe(convs => {
        this.conversations = convs;
      })
    );

    this.subscriptions.add(
      this.stateService.activeConversationId$.subscribe(id => {
        this.activeConversationId = id;
        this.loadActiveConversationMessages();
      })
    );

    if (this.stateService.getConversations().length === 0) {
      this.stateService.createConversation([
        { sender: 'bot', text: this.getWelcomeMessage(), lang: this.currentLanguage }
      ]);
    }
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
    document.removeEventListener('mousemove', this.resizeMoveHandler);
    document.removeEventListener('mouseup', this.resizeUpHandler);
  }

  private loadActiveConversationMessages(): void {
    const active = this.stateService.getActiveConversation();
    this.messages = active ? active.messages : [];
    this.cdr.detectChanges();
  }

  private persistMessages(): void {
    if (this.activeConversationId) {
      this.stateService.updateMessages(this.activeConversationId, this.messages);
    }
  }

  private detectBrowserLanguage(): SupportedLanguage {
    const browserLang = navigator.language.slice(0, 2).toLowerCase();
    if (this.availableLanguages.includes(browserLang as SupportedLanguage)) {
      return browserLang as SupportedLanguage;
    }
    return 'fr';
  }

  setLanguage(lang: SupportedLanguage): void {
    this.currentLanguage = lang;
    this.applyLanguage(lang);
  }

  private applyLanguage(lang: SupportedLanguage): void {
    this.t = TRANSLATIONS[lang];
    this.suggestions = this.getSuggestions();
  }

  toggleWidget(): void {
    this.stateService.toggle();
  }

  toggleFullscreen(): void {
    this.isFullscreen = !this.isFullscreen;
  }

  toggleSidebar(): void {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

  // ── Sidebar resize ────────────────────────────────────────

  startResize(event: MouseEvent): void {
    this.isResizing = true;
    event.preventDefault();
    document.addEventListener('mousemove', this.resizeMoveHandler);
    document.addEventListener('mouseup', this.resizeUpHandler);
  }

  private onResizeMove(event: MouseEvent): void {
    if (!this.isResizing) return;

    // Mirror the drag direction for RTL layouts (Arabic)
    const isRtl = this.currentLanguage === 'ar';
    const rawWidth = isRtl
      ? window.innerWidth - event.clientX
      : event.clientX;

    this.sidebarWidth = Math.min(
      this.maxSidebarWidth,
      Math.max(this.minSidebarWidth, rawWidth)
    );
    this.cdr.detectChanges();
  }

  private onResizeEnd(): void {
    this.isResizing = false;
    document.removeEventListener('mousemove', this.resizeMoveHandler);
    document.removeEventListener('mouseup', this.resizeUpHandler);
  }

  getWelcomeMessage(): string {
    const messages = this.t.welcomeMessages;
    switch (this.currentRole) {
      case 'INVESTOR': return messages.INVESTOR;
      case 'PARTNER': return messages.PARTNER;
      case 'LOCAL_PARTNER': return messages.LOCAL_PARTNER;
      case 'ADMIN': return messages.ADMIN;
      default: return messages.default;
    }
  }

  getSuggestions(): string[] {
    const suggestions = this.t.suggestions;
    switch (this.currentRole) {
      case 'INVESTOR': return suggestions.INVESTOR;
      case 'PARTNER': return suggestions.PARTNER;
      case 'LOCAL_PARTNER': return suggestions.LOCAL_PARTNER;
      case 'ADMIN': return suggestions.ADMIN;
      default: return suggestions.default;
    }
  }

  sendSuggestion(question: string): void {
    this.userInput = question;
    this.sendMessage();
  }

  sendMessage(): void {
    const text = this.userInput.trim();
    if (!text) return;

    this.lastUserQuestion = text;

    const isFirstUserMessage = !this.messages.some(m => m.sender === 'user');

    this.messages.push({ sender: 'user', text, lang: this.currentLanguage });
    this.userInput = '';
    this.isBotTyping = true;
    this.persistMessages();
    this.cdr.detectChanges();

    if (isFirstUserMessage && this.activeConversationId) {
      const shortTitle = text.length > 40 ? text.slice(0, 40) + '…' : text;
      this.stateService.renameIfDefault(this.activeConversationId, shortTitle);
    }

    this.chatbotService.sendMessage(text, this.currentRole, this.currentLanguage).subscribe({
      next: (reply) => {
        this.messages.push({
          sender: 'bot',
          text: reply.message,
          requiresExpert: reply.requiresExpert,
          lang: this.currentLanguage
        });
        this.isBotTyping = false;
        this.persistMessages();
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.messages.push({
          sender: 'bot',
          text: 'Une erreur est survenue. Merci de réessayer plus tard.',
          lang: this.currentLanguage
        });
        this.isBotTyping = false;
        this.persistMessages();
        this.cdr.detectChanges();
        console.error('Chatbot error:', err);
      }
    });
  }

  getExpertButtonLabel(msgLang: string | undefined): string {
    const lang = (msgLang ?? this.currentLanguage) as SupportedLanguage;
    return TRANSLATIONS[lang].expertButton;
  }

  goToExpertPage(): void {
    const encodedQuestion = encodeURIComponent(this.lastUserQuestion);
    window.location.href = `/consultation?question=${encodedQuestion}`;
  }

  clearConversation(): void {
    this.messages = [{ sender: 'bot', text: this.getWelcomeMessage(), lang: this.currentLanguage }];
    this.persistMessages();
  }

  // ── Conversation history ──────────────────────────────────

  newConversation(): void {
    this.stateService.createConversation([
      { sender: 'bot', text: this.getWelcomeMessage(), lang: this.currentLanguage }
    ]);
  }

  selectConversation(id: string): void {
    this.stateService.switchConversation(id);
  }

  deleteConversation(id: string, event: Event): void {
    event.stopPropagation();
    this.stateService.deleteConversation(id);
    if (this.stateService.getConversations().length === 0) {
      this.newConversation();
    }
  }

  startRename(conv: Conversation, event: Event): void {
    event.stopPropagation();
    this.renamingId = conv.id;
    this.renameInput = conv.name;
  }

  confirmRename(id: string): void {
    const trimmed = this.renameInput.trim();
    if (trimmed) {
      this.stateService.renameConversation(id, trimmed);
    }
    this.renamingId = null;
  }

  cancelRename(): void {
    this.renamingId = null;
  }

  private initSpeechRecognition(): void {
    const SpeechRecognitionApi = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognitionApi) {
      this.speechSupported = false;
      return;
    }

    this.recognition = new SpeechRecognitionApi();
    this.recognition.continuous = false;
    this.recognition.interimResults = false;

    this.recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      this.userInput = transcript;
      this.isRecording = false;
      this.cdr.detectChanges();
    };

    this.recognition.onerror = () => {
      this.isRecording = false;
      this.cdr.detectChanges();
    };

    this.recognition.onend = () => {
      this.isRecording = false;
      this.cdr.detectChanges();
    };
  }

  toggleVoiceInput(): void {
    if (!this.recognition || this.isRecording) {
      this.recognition?.stop();
      this.isRecording = false;
      return;
    }

    const langMap: Record<SupportedLanguage, string> = {
      fr: 'fr-FR',
      en: 'en-US',
      ar: 'ar-TN'
    };
    this.recognition.lang = langMap[this.currentLanguage];

    this.isRecording = true;
    this.recognition.start();
  }
}
